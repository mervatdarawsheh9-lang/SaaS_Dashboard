import type { JobPost, LinkedInPost, LinkedInSyncState } from '../types/recruitment';
import { branchById } from '../data/branches';

/**
 * MOCK LINKEDIN INTEGRATION — NOT CONNECTED TO LINKEDIN.
 *
 * Nothing in this module talks to LinkedIn. It exists so the dashboard can be
 * exercised end to end, and so the real integration has exactly one seam to
 * replace. To go live:
 *
 *   1. Register the app and obtain an OAuth 2.0 token with `w_member_social`
 *      (for feed posts) and the Job Posting API partner scope (for vacancies).
 *   2. Replace the two functions below with calls to
 *      POST https://api.linkedin.com/v2/ugcPosts            (feed posts)
 *      POST https://api.linkedin.com/v2/simpleJobPostings   (vacancies)
 *   3. Map the returned `id` onto `postUrn` and build `permalink` from it.
 *   4. Move the calls behind your own backend — LinkedIn does not allow the
 *      token to be exposed in a browser client.
 *
 * The return shape is already the real one, so callers do not change.
 */

export const LINKEDIN_CONNECTED = false;

export const integrationNotice =
'Not connected to LinkedIn. Publishing is simulated locally so the workflow can be reviewed — swap utils/linkedin.ts for the real Job Posting and Share API calls to go live.';

function fakeUrn(): string {
  return `urn:li:share:${Math.floor(7_200_000_000_000 + Math.random() * 90_000_000_000)}`;
}

async function settle<T>(value: T, delay = 700): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), delay));
}

/** Simulates pushing a vacancy to the LinkedIn Job Posting API. */
export async function publishJobToLinkedIn(job: JobPost): Promise<LinkedInSyncState> {
  const urn = fakeUrn();
  const id = urn.split(':').pop();
  return settle({
    postUrn: urn,
    permalink: `https://www.linkedin.com/jobs/view/${id}`,
    syncedAt: new Date().toISOString().slice(0, 19),
    status: 'Synced',
    message: `Simulated publish of "${job.title}". ${integrationNotice}`,
    impressions: 0,
    clicks: 0
  });
}

/** Simulates pushing a feed update to the LinkedIn Share API. */
export async function publishPostToLinkedIn(post: LinkedInPost): Promise<LinkedInSyncState> {
  const urn = fakeUrn();
  const id = urn.split(':').pop();
  return settle({
    postUrn: urn,
    permalink: `https://www.linkedin.com/feed/update/${id}`,
    syncedAt: new Date().toISOString().slice(0, 19),
    status: 'Synced',
    message: `Simulated publish of the feed update. ${integrationNotice}`,
    impressions: 0,
    clicks: 0
  });
}

/** The copy LinkedIn would render for a vacancy, used by the preview panel. */
export function renderJobPreview(job: JobPost): string {
  const branch = branchById(job.branchId);
  const pay =
  job.salaryMin && job.salaryMax ?
  `${job.currency} ${job.salaryMin.toLocaleString()} – ${job.salaryMax.toLocaleString()} per year` :
  'Compensation shared at first interview';

  return [
  `${job.title} — ${branch ? `${branch.city}, ${branch.country}` : 'Location to confirm'}`,
  `${job.employmentType} · ${job.department} · ${job.openings} opening${job.openings === 1 ? '' : 's'}`,
  '',
  job.description,
  '',
  `What we need: ${job.requiredSkills.join(', ')}`,
  `Experience: ${job.minExperienceYears}+ years · Education: ${job.education}`,
  pay,
  `Apply by ${job.deadline}`].
  join('\n');
}