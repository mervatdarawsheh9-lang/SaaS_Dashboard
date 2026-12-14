import type { Candidate, CandidateMatch, EducationLevel, JobPost, MatchBand } from '../types/recruitment';

/**
 * Transparent, rule-based candidate matching. No AI, no external service — every
 * point in the score traces back to one of the factors returned below, so HR can
 * challenge a number rather than trust it.
 */

const educationRank: Record<EducationLevel, number> = {
  'High school': 1,
  Diploma: 2,
  Bachelor: 3,
  Master: 4,
  PhD: 5
};

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

function level(candidate: Candidate, skill: string): number {
  if (candidate.skillLevels[skill] !== undefined) return candidate.skillLevels[skill];
  // Listed without a measured level still counts as working knowledge.
  return candidate.skills.includes(skill) ? 60 : 0;
}

export function matchCandidate(candidate: Candidate, job: JobPost): CandidateMatch {
  const required = job.requiredSkills;
  const perSkill = required.map((skill) => ({ skill, value: level(candidate, skill) }));

  // 1. Required skills — the single heaviest factor.
  const skillScore =
  required.length === 0 ?
  100 :
  clamp(perSkill.reduce((sum, item) => sum + Math.min(1, item.value / 80), 0) / required.length * 100);

  // 2. Experience against the minimum the role asks for.
  const experienceScore = clamp(candidate.experienceYears / Math.max(1, job.minExperienceYears) * 100);

  // 3. Education, with no penalty for exceeding the requirement.
  const educationScore = clamp(
    educationRank[candidate.education] / educationRank[job.education] * 100
  );

  // 4. Title relevance — shared significant words between current and target title.
  const titleScore = titleRelevance(candidate.currentTitle, job.title);

  // 5. Required technologies: how many of the listed skills are present at all.
  const covered = required.filter((skill) => level(candidate, skill) >= 50).length;
  const technologyScore = required.length === 0 ? 100 : clamp(covered / required.length * 100);

  // 6. Location — same branch is ideal, elsewhere means relocation or remote.
  const locationScore = candidate.branchId === job.branchId ? 100 : candidate.branchId === '' ? 55 : 65;

  // 7. Employment type alignment.
  const typeScore = candidate.preferredEmploymentType === job.employmentType ? 100 : 45;

  const factors = [
  { label: 'Required skills', value: skillScore, weight: 0.32, note: `${covered} of ${required.length} required skills at working level or above.` },
  { label: 'Experience', value: experienceScore, weight: 0.18, note: `${candidate.experienceYears} years against a ${job.minExperienceYears}-year minimum.` },
  { label: 'Technologies', value: technologyScore, weight: 0.12, note: 'Breadth of coverage across the listed tech stack.' },
  { label: 'Role relevance', value: titleScore, weight: 0.12, note: `Current title: ${candidate.currentTitle}.` },
  { label: 'Education', value: educationScore, weight: 0.1, note: `${candidate.education} against a required ${job.education}.` },
  { label: 'Location', value: locationScore, weight: 0.09, note: candidate.location },
  { label: 'Employment type', value: typeScore, weight: 0.07, note: `Prefers ${candidate.preferredEmploymentType.toLowerCase()}.` }];


  const score = clamp(factors.reduce((sum, factor) => sum + factor.value * factor.weight, 0));

  const strengths = perSkill.
  filter((item) => item.value >= 80).
  sort((a, b) => b.value - a.value).
  slice(0, 4).
  map((item) => `${item.skill} at ${item.value}%`);

  const gaps = perSkill.
  filter((item) => item.value < 60).
  sort((a, b) => a.value - b.value).
  map((item) => item.value === 0 ? `${item.skill} — not listed` : `${item.skill} at ${item.value}%`);

  if (candidate.experienceYears < job.minExperienceYears) {
    gaps.unshift(`${job.minExperienceYears - candidate.experienceYears} years short of the experience bar`);
  }
  if (candidate.preferredEmploymentType !== job.employmentType) {
    gaps.push(`Wants ${candidate.preferredEmploymentType.toLowerCase()}, role is ${job.employmentType.toLowerCase()}`);
  }

  return { candidateId: candidate.id, score, band: bandFor(score), factors, strengths, gaps };
}

function titleRelevance(currentTitle: string, jobTitle: string): number {
  const stop = new Set(['at', 'the', 'of', 'and', 'a', 'contract', 'senior', 'junior', 'staff', 'lead']);
  const words = (value: string) =>
  value.
  toLowerCase().
  replace(/[^a-z\s]/g, ' ').
  split(/\s+/).
  filter((word) => word.length > 2 && !stop.has(word));

  const target = words(jobTitle);
  const current = words(currentTitle);
  if (target.length === 0) return 70;
  const overlap = target.filter((word) => current.includes(word)).length;
  return clamp(35 + overlap / target.length * 65);
}

export function bandFor(score: number): MatchBand {
  if (score >= 90) return 'Excellent match';
  if (score >= 75) return 'Strong match';
  if (score >= 60) return 'Potential match';
  return 'Low match';
}

export const bandTone: Record<MatchBand, 'accent' | 'slate' | 'gold' | 'neutral'> = {
  'Excellent match': 'accent',
  'Strong match': 'slate',
  'Potential match': 'gold',
  'Low match': 'neutral'
};

export const statusTone: Record<string, 'accent' | 'slate' | 'gold' | 'clay' | 'rose' | 'neutral'> = {
  New: 'slate',
  'Under review': 'gold',
  Shortlisted: 'accent',
  Interview: 'clay',
  Rejected: 'rose',
  Hired: 'accent'
};

export const jobStatusTone: Record<string, 'accent' | 'slate' | 'gold' | 'rose' | 'neutral'> = {
  Draft: 'neutral',
  Published: 'accent',
  Expired: 'gold',
  Closed: 'slate'
};