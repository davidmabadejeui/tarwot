import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'tarwot.onboarding.v1';

export type OnboardingState = {
  skills: string[];
  experience: 'Beginner' | 'Intermediate' | 'Advanced';
  email: string;
  provider: 'email' | 'google' | 'apple' | null;
  acceptedTerms: boolean;
  fullName: string;
  username: string;
  avatar: string;
  bio: string;
  notifications: {
    reminders: boolean;
    achievements: boolean;
    feedback: boolean;
    updates: boolean;
  };
  complete: boolean;
};

const DEFAULTS: OnboardingState = {
  skills: [],
  experience: 'Intermediate',
  email: '',
  provider: null,
  acceptedTerms: false,
  fullName: 'John Hakim',
  username: '@Hakim63548',
  avatar: '',
  bio: '',
  notifications: {
    reminders: true,
    achievements: true,
    feedback: true,
    updates: true,
  },
  complete: false,
};

function load(): OnboardingState {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<OnboardingState>;
    return {
      ...DEFAULTS,
      ...parsed,
      notifications: { ...DEFAULTS.notifications, ...(parsed.notifications ?? {}) },
    };
  } catch {
    return DEFAULTS;
  }
}

let state: OnboardingState = load();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage can be unavailable in private mode — onboarding stays in memory */
  }
}

export function updateOnboarding(patch: Partial<OnboardingState>): void {
  state = { ...state, ...patch };
  persist();
  emit();
}

export function useOnboarding(): OnboardingState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => state,
  );
}
