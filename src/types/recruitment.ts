import type { EmploymentType } from './hr';

export type JobStatus = 'Draft' | 'Published' | 'Expired' | 'Closed';

export type EducationLevel = 'High school' | 'Diploma' | 'Bachelor' | 'Master' | 'PhD';

/**
 * A job post authored in the dashboard and pushed to LinkedIn.
 *
 * `linkedin` holds everything the outbound integration needs. Right now it is
 * populated by the mock publisher in `utils/linkedin.ts`; swapping that module
 * for a real LinkedIn Job Posting API call is the only change required.
 */
export interface JobPost {
  id: string;
  title: string;
  department: string;
  branchId: string;
  employmentType: EmploymentType;
  description: string;
  requiredSkills: string[];
  minExperienceYears: number;
  education: EducationLevel;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;
  deadline: string;
  openings: number;
  status: JobStatus;
  createdAt: string;
  publishedAt: string | null;
  hiringManagerId: string;
  /** Result of the last publish attempt. */
  linkedin: LinkedInSyncState;
}

export interface LinkedInSyncState {
  /** Never synced when null. */
  postUrn: string | null;
  permalink: string | null;
  syncedAt: string | null;
  status: 'Not synced' | 'Syncing' | 'Synced' | 'Failed';
  message: string | null;
  impressions: number;
  clicks: number;
}

export type PostAudience = 'Public' | 'Company followers' | 'Group';

/** A plain LinkedIn update — company news, culture posts, hiring shout-outs. */
export interface LinkedInPost {
  id: string;
  body: string;
  audience: PostAudience;
  attachedJobId: string | null;
  hashtags: string[];
  status: 'Draft' | 'Published';
  createdAt: string;
  authorId: string;
  linkedin: LinkedInSyncState;
}

export type ApplicationStatus =
'New' |
'Under review' |
'Shortlisted' |
'Interview' |
'Rejected' |
'Hired';

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  photo: string;
  email: string;
  phone: string;
  location: string;
  /** Branch the candidate could realistically work from, '' when fully remote. */
  branchId: string;
  appliedAt: string;
  experienceYears: number;
  education: EducationLevel;
  currentTitle: string;
  skills: string[];
  /** Self-reported level per skill, 0-100, used by the matching engine. */
  skillLevels: Record<string, number>;
  resumeName: string;
  linkedinUrl: string;
  status: ApplicationStatus;
  source: 'LinkedIn' | 'Referral' | 'Careers page';
  summary: string;
  preferredEmploymentType: EmploymentType;
  noticePeriodWeeks: number;
}

export type MatchBand = 'Excellent match' | 'Strong match' | 'Potential match' | 'Low match';

export interface CandidateMatch {
  candidateId: string;
  score: number;
  band: MatchBand;
  factors: {label: string;value: number;weight: number;note: string;}[];
  strengths: string[];
  gaps: string[];
}

export const applicationStages: ApplicationStatus[] = [
'New',
'Under review',
'Shortlisted',
'Interview',
'Hired'];