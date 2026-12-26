import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'tarwot.portfolio-projects.v1';

export type UserProject = {
  id: string;
  title: string;
  description: string;
  year: string;
  tags: string[];
  tone: 'cyan' | 'orange' | 'neutral';
  createdAt: string;
};

function load(): UserProject[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (value): value is UserProject =>
        Boolean(value) &&
        typeof value === 'object' &&
        typeof (value as UserProject).id === 'string' &&
        typeof (value as UserProject).title === 'string',
    );
  } catch {
    return [];
  }
}

let projects: UserProject[] = load();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    /* storage can be unavailable in private mode — projects stay in memory */
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function userProjects(): UserProject[] {
  return projects;
}

export function usePortfolioProjects(): UserProject[] {
  return useSyncExternalStore(subscribe, userProjects, userProjects);
}

/** Saves a new portfolio project and notifies gamification listeners. */
export function addPortfolioProject(input: {
  title: string;
  description?: string;
}): UserProject {
  const tones: UserProject['tone'][] = ['cyan', 'orange', 'neutral'];
  const project: UserProject = {
    id: `project-${Date.now()}-${projects.length + 1}`,
    title: input.title.trim(),
    description: (input.description ?? '').trim() || 'Portfolio project draft.',
    year: String(new Date().getFullYear()),
    tags: ['Portfolio'],
    tone: tones[projects.length % tones.length],
    createdAt: new Date().toISOString(),
  };
  projects = [...projects, project];
  persist();
  emit();
  return project;
}

export function removePortfolioProject(id: string): void {
  if (!projects.some((project) => project.id === id)) return;
  projects = projects.filter((project) => project.id !== id);
  persist();
  emit();
}
