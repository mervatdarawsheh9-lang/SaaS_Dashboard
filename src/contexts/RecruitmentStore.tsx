import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { jobPosts as seedJobs, linkedInPosts as seedPosts } from '../data/jobs';
import { candidates as seedCandidates } from '../data/candidates';
import { loadState, saveState } from '../utils/storage';
import { publishJobToLinkedIn, publishPostToLinkedIn } from '../utils/linkedin';
import type { ApplicationStatus, Candidate, JobPost, LinkedInPost } from '../types/recruitment';

const STORE_KEY = 'recruitment';

interface Persisted {
  jobs: JobPost[];
  posts: LinkedInPost[];
  candidateStatus: Record<string, ApplicationStatus>;
  /** Ids removed by HR, including seeded ones. */
  deleted: string[];
}

const emptyState: Persisted = { jobs: [], posts: [], candidateStatus: {}, deleted: [] };

export type JobDraft = Omit<JobPost, 'id' | 'createdAt' | 'publishedAt' | 'status' | 'linkedin'>;

interface RecruitmentValue {
  jobs: JobPost[];
  posts: LinkedInPost[];
  candidates: Candidate[];
  jobById: Record<string, JobPost>;
  candidatesForJob: (jobId: string) => Candidate[];
  /** Returns the id of the created job. */
  createJob: (draft: JobDraft, publish: boolean) => Promise<string>;
  updateJob: (id: string, draft: JobDraft) => void;
  publishJob: (id: string) => Promise<void>;
  closeJob: (id: string) => void;
  duplicateJob: (id: string) => string;
  deleteJob: (id: string) => void;
  createPost: (body: string, audience: LinkedInPost['audience'], attachedJobId: string | null, hashtags: string[], publish: boolean) => Promise<void>;
  deletePost: (id: string) => void;
  publishPost: (id: string) => Promise<void>;
  setCandidateStatus: (candidateId: string, status: ApplicationStatus) => void;
  busyId: string | null;
}

const RecruitmentContext = createContext<RecruitmentValue | null>(null);

const stamp = () => new Date().toISOString().slice(0, 19);
const makeId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

export function RecruitmentProvider({ children }: {children: React.ReactNode;}) {
  const [state, setState] = useState<Persisted>(() => loadState<Persisted>(STORE_KEY, emptyState));
  const [busyId, setBusyId] = useState<string | null>(null);

  const commit = useCallback((next: (prev: Persisted) => Persisted) => {
    setState((prev) => {
      const value = next(prev);
      saveState(STORE_KEY, value);
      return value;
    });
  }, []);

  const value = useMemo<RecruitmentValue>(() => {
    // Locally edited jobs override the seed; locally created ones come first.
    const edited = new Map(state.jobs.map((job) => [job.id, job]));
    const jobs = [
    ...state.jobs.filter((job) => !seedJobs.some((seed) => seed.id === job.id)),
    ...seedJobs.map((seed) => edited.get(seed.id) ?? seed)].
    filter((job) => !state.deleted.includes(job.id));

    const editedPosts = new Map(state.posts.map((post) => [post.id, post]));
    const posts = [
    ...state.posts.filter((post) => !seedPosts.some((seed) => seed.id === post.id)),
    ...seedPosts.map((seed) => editedPosts.get(seed.id) ?? seed)].
    filter((post) => !state.deleted.includes(post.id));

    const candidates = seedCandidates.map((candidate) => ({
      ...candidate,
      status: state.candidateStatus[candidate.id] ?? candidate.status
    }));

    const jobById: Record<string, JobPost> = {};
    jobs.forEach((job) => {
      jobById[job.id] = job;
    });

    const writeJob = (job: JobPost) =>
    commit((prev) => ({
      ...prev,
      jobs: prev.jobs.some((item) => item.id === job.id) ?
      prev.jobs.map((item) => item.id === job.id ? job : item) :
      [...prev.jobs, job]
    }));

    const writePost = (post: LinkedInPost) =>
    commit((prev) => ({
      ...prev,
      posts: prev.posts.some((item) => item.id === post.id) ?
      prev.posts.map((item) => item.id === post.id ? post : item) :
      [...prev.posts, post]
    }));

    return {
      jobs,
      posts,
      candidates,
      jobById,
      busyId,
      candidatesForJob: (jobId) => candidates.filter((candidate) => candidate.jobId === jobId),

      createJob: async (draft, publish) => {
        const id = makeId('job');
        const base: JobPost = {
          ...draft,
          id,
          createdAt: stamp(),
          publishedAt: null,
          status: 'Draft',
          linkedin: { postUrn: null, permalink: null, syncedAt: null, status: 'Not synced', message: null, impressions: 0, clicks: 0 }
        };
        writeJob(base);
        if (publish) {
          setBusyId(id);
          const sync = await publishJobToLinkedIn(base);
          writeJob({ ...base, status: 'Published', publishedAt: stamp(), linkedin: sync });
          setBusyId(null);
        }
        return id;
      },

      updateJob: (id, draft) => {
        const current = jobById[id];
        if (!current) return;
        writeJob({ ...current, ...draft });
      },

      publishJob: async (id) => {
        const current = jobById[id];
        if (!current) return;
        setBusyId(id);
        writeJob({ ...current, linkedin: { ...current.linkedin, status: 'Syncing' } });
        const sync = await publishJobToLinkedIn(current);
        writeJob({ ...current, status: 'Published', publishedAt: stamp(), linkedin: sync });
        setBusyId(null);
      },

      closeJob: (id) => {
        const current = jobById[id];
        if (!current) return;
        writeJob({ ...current, status: 'Closed' });
      },

      duplicateJob: (id) => {
        const current = jobById[id];
        if (!current) return '';
        const newId = makeId('job');
        writeJob({
          ...current,
          id: newId,
          title: `${current.title} (copy)`,
          status: 'Draft',
          createdAt: stamp(),
          publishedAt: null,
          linkedin: { postUrn: null, permalink: null, syncedAt: null, status: 'Not synced', message: null, impressions: 0, clicks: 0 }
        });
        return newId;
      },

      deleteJob: (id) => {
        commit((prev) => ({
          ...prev,
          jobs: prev.jobs.filter((item) => item.id !== id),
          deleted: [...prev.deleted, id]
        }));
      },

      createPost: async (body, audience, attachedJobId, hashtags, publish) => {
        const id = makeId('post');
        const base: LinkedInPost = {
          id,
          body,
          audience,
          attachedJobId,
          hashtags,
          status: 'Draft',
          createdAt: stamp(),
          authorId: 'e-1005',
          linkedin: { postUrn: null, permalink: null, syncedAt: null, status: 'Not synced', message: null, impressions: 0, clicks: 0 }
        };
        writePost(base);
        if (publish) {
          setBusyId(id);
          const sync = await publishPostToLinkedIn(base);
          writePost({ ...base, status: 'Published', linkedin: sync });
          setBusyId(null);
        }
      },

      publishPost: async (id) => {
        const current = posts.find((post) => post.id === id);
        if (!current) return;
        setBusyId(id);
        const sync = await publishPostToLinkedIn(current);
        writePost({ ...current, status: 'Published', linkedin: sync });
        setBusyId(null);
      },

      deletePost: (id) => {
        commit((prev) => ({
          ...prev,
          posts: prev.posts.filter((post) => post.id !== id),
          deleted: [...prev.deleted, id]
        }));
      },

      setCandidateStatus: (candidateId, status) => {
        commit((prev) => ({
          ...prev,
          candidateStatus: { ...prev.candidateStatus, [candidateId]: status }
        }));
      }
    };
  }, [state, busyId, commit]);

  return <RecruitmentContext.Provider value={value}>{children}</RecruitmentContext.Provider>;
}

export function useRecruitment(): RecruitmentValue {
  const context = useContext(RecruitmentContext);
  if (!context) throw new Error('useRecruitment must be used inside RecruitmentProvider');
  return context;
}