import type { JobPost, LinkedInPost } from '../types/recruitment';

const notSynced = {
  postUrn: null,
  permalink: null,
  syncedAt: null,
  status: 'Not synced' as const,
  message: null,
  impressions: 0,
  clicks: 0
};

export const jobPosts: JobPost[] = [
{
  id: 'job-4101',
  title: 'Senior Frontend Engineer',
  department: 'Engineering',
  branchId: 'br-arbab',
  employmentType: 'Full-time',
  description:
  'You will own the web platform alongside our frontend guild: shipping the design system into production, keeping the app fast on mid-range devices, and mentoring two mid-level engineers. Our stack is React, TypeScript and a component library we maintain in-house.',
  requiredSkills: ['React', 'TypeScript', 'CSS', 'Testing', 'Git', 'Accessibility'],
  minExperienceYears: 5,
  education: 'Bachelor',
  salaryMin: 84000,
  salaryMax: 104000,
  currency: 'USD',
  deadline: '2026-10-15',
  openings: 2,
  status: 'Published',
  createdAt: '2026-08-04T09:10:00',
  publishedAt: '2026-08-05T08:00:00',
  hiringManagerId: 'e-1001',
  linkedin: {
    postUrn: 'urn:li:share:7221904455121',
    permalink: 'https://www.linkedin.com/jobs/view/7221904455121',
    syncedAt: '2026-08-05T08:00:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Job Posting API to go live.',
    impressions: 4820,
    clicks: 331
  }
},
{
  id: 'job-4102',
  title: 'Backend Engineer',
  department: 'Engineering',
  branchId: 'br-riyadh',
  employmentType: 'Full-time',
  description:
  'Join the platform team building our payments and billing services in Go. You will work close to Postgres, own your services in production, and help us finish the migration off the legacy ledger.',
  requiredSkills: ['Go', 'PostgreSQL', 'Kubernetes', 'Observability', 'Git'],
  minExperienceYears: 3,
  education: 'Bachelor',
  salaryMin: 68000,
  salaryMax: 86000,
  currency: 'USD',
  deadline: '2026-09-30',
  openings: 1,
  status: 'Published',
  createdAt: '2026-07-21T11:00:00',
  publishedAt: '2026-07-22T08:30:00',
  hiringManagerId: 'e-1002',
  linkedin: {
    postUrn: 'urn:li:share:7218440012993',
    permalink: 'https://www.linkedin.com/jobs/view/7218440012993',
    syncedAt: '2026-07-22T08:30:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Job Posting API to go live.',
    impressions: 6140,
    clicks: 402
  }
},
{
  id: 'job-4103',
  title: 'Product Designer',
  department: 'Design',
  branchId: 'br-dubai',
  employmentType: 'Full-time',
  description:
  'Design end-to-end for our Gulf market surface: research, flows, high-fidelity UI, and the component contributions that come out of it. You will pair daily with engineering and run your own discovery.',
  requiredSkills: ['Prototyping', 'User research', 'Design systems', 'Accessibility', 'Communication'],
  minExperienceYears: 4,
  education: 'Bachelor',
  salaryMin: 64000,
  salaryMax: 80000,
  currency: 'USD',
  deadline: '2026-09-22',
  openings: 1,
  status: 'Published',
  createdAt: '2026-08-12T14:20:00',
  publishedAt: '2026-08-13T09:00:00',
  hiringManagerId: 'e-1006',
  linkedin: {
    postUrn: 'urn:li:share:7223118776540',
    permalink: 'https://www.linkedin.com/jobs/view/7223118776540',
    syncedAt: '2026-08-13T09:00:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Job Posting API to go live.',
    impressions: 3290,
    clicks: 214
  }
},
{
  id: 'job-4104',
  title: 'Customer Success Manager',
  department: 'Customer Success',
  branchId: 'br-riyadh',
  employmentType: 'Full-time',
  description:
  'Own a portfolio of enterprise accounts across Saudi Arabia: onboarding, quarterly business reviews, renewal risk and escalation handling. Arabic and English fluency both required.',
  requiredSkills: ['Onboarding', 'Escalation handling', 'QBRs', 'Communication'],
  minExperienceYears: 3,
  education: 'Bachelor',
  salaryMin: 52000,
  salaryMax: 66000,
  currency: 'USD',
  deadline: '2026-09-12',
  openings: 1,
  status: 'Expired',
  createdAt: '2026-06-18T10:00:00',
  publishedAt: '2026-06-19T08:00:00',
  hiringManagerId: 'e-1009',
  linkedin: {
    postUrn: 'urn:li:share:7211002884517',
    permalink: 'https://www.linkedin.com/jobs/view/7211002884517',
    syncedAt: '2026-06-19T08:00:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Job Posting API to go live.',
    impressions: 5210,
    clicks: 288
  }
},
{
  id: 'job-4105',
  title: 'Data Analyst',
  department: 'Finance',
  branchId: 'br-dubai',
  employmentType: 'Contract',
  description:
  'Twelve-month contract to extend our revenue reporting layer: dbt models, Looker dashboards, and the forecasting inputs Finance relies on for headcount planning.',
  requiredSkills: ['SQL & reporting', 'dbt', 'Looker', 'Python', 'Forecasting'],
  minExperienceYears: 2,
  education: 'Bachelor',
  salaryMin: null,
  salaryMax: null,
  currency: 'USD',
  deadline: '2026-10-31',
  openings: 1,
  status: 'Draft',
  createdAt: '2026-08-26T16:40:00',
  publishedAt: null,
  hiringManagerId: 'e-1007',
  linkedin: { ...notSynced }
},
{
  id: 'job-4106',
  title: 'People Ops Coordinator',
  department: 'People Ops',
  branchId: 'br-arbab',
  employmentType: 'Full-time',
  description:
  'Support the full employee lifecycle from offer to offboarding: onboarding logistics, document compliance, HRIS hygiene and the reporting People Ops runs each month.',
  requiredSkills: ['Onboarding', 'HRIS', 'Communication', 'Scheduling'],
  minExperienceYears: 1,
  education: 'Diploma',
  salaryMin: 30000,
  salaryMax: 38000,
  currency: 'USD',
  deadline: '2026-08-20',
  openings: 1,
  status: 'Closed',
  createdAt: '2026-05-30T09:00:00',
  publishedAt: '2026-06-01T08:00:00',
  hiringManagerId: 'e-1005',
  linkedin: {
    postUrn: 'urn:li:share:7205661229004',
    permalink: 'https://www.linkedin.com/jobs/view/7205661229004',
    syncedAt: '2026-06-01T08:00:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Job Posting API to go live.',
    impressions: 2870,
    clicks: 176
  }
}];


export const linkedInPosts: LinkedInPost[] = [
{
  id: 'post-9001',
  body: "We're growing the web platform team in Irbid. If you care about design systems, performance on mid-range devices, and shipping work people actually use — our Senior Frontend Engineer role is open, with two seats to fill.",
  audience: 'Public',
  attachedJobId: 'job-4101',
  hashtags: ['hiring', 'frontend', 'irbid'],
  status: 'Published',
  createdAt: '2026-08-05T08:05:00',
  authorId: 'e-1005',
  linkedin: {
    postUrn: 'urn:li:share:7221904888120',
    permalink: 'https://www.linkedin.com/feed/update/7221904888120',
    syncedAt: '2026-08-05T08:05:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Share API to go live.',
    impressions: 9240,
    clicks: 512
  }
},
{
  id: 'post-9002',
  body: 'Our Dubai design team spent the week with customers across the Gulf, sitting beside the people who use the product every day. Research-led design is not a phase for us — it is how the roadmap gets written.',
  audience: 'Company followers',
  attachedJobId: null,
  hashtags: ['design', 'userresearch', 'dubai'],
  status: 'Published',
  createdAt: '2026-08-19T12:30:00',
  authorId: 'e-1006',
  linkedin: {
    postUrn: 'urn:li:share:7224551200871',
    permalink: 'https://www.linkedin.com/feed/update/7224551200871',
    syncedAt: '2026-08-19T12:30:00',
    status: 'Synced',
    message: 'Mock publish — connect the LinkedIn Share API to go live.',
    impressions: 5130,
    clicks: 187
  }
},
{
  id: 'post-9003',
  body: 'Riyadh team: we are opening a Backend Engineer seat on the payments platform. Go, Postgres, and real ownership in production.',
  audience: 'Public',
  attachedJobId: 'job-4102',
  hashtags: ['hiring', 'golang', 'riyadh'],
  status: 'Draft',
  createdAt: '2026-08-27T15:10:00',
  authorId: 'e-1005',
  linkedin: { ...notSynced }
}];