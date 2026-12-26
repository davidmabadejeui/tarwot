import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'tarwot.study-hours.v1';

/** Local calendar day in YYYY-MM-DD form. */
export function dayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export type StudyHours = Record<string, number>;

let state: StudyHours = load();
const listeners = new Set<() => void>();

function load(): StudyHours {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: StudyHours = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === 'number' && Number.isFinite(value) && value > 0) result[key] = value;
    }
    return result;
  } catch {
    return {};
  }
}

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage can be unavailable in private mode — study hours stay in memory */
  }
}

/** Adds studied minutes to the current local day. */
export function addStudyMinutes(minutes: number, date = new Date()): void {
  if (!Number.isFinite(minutes) || minutes <= 0) return;
  const key = dayKey(date);
  state = { ...state, [key]: Number(((state[key] ?? 0) + minutes / 60).toFixed(3)) };
  persist();
  emit();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Non-reactive snapshot of logged study hours by calendar day. */
export function studyHoursSnapshot(): StudyHours {
  return state;
}

export function useStudyHours(): StudyHours {
  return useSyncExternalStore(subscribe, studyHoursSnapshot, studyHoursSnapshot);
}

/** Consecutive days with study activity, counting back from today or yesterday. */
export function currentStreak(hours: StudyHours = state, now = new Date()): number {
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!(hours[dayKey(cursor)] > 0)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!(hours[dayKey(cursor)] > 0)) return 0;
  }
  let streak = 0;
  while (hours[dayKey(cursor)] > 0) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/** Monday-to-Sunday keys and short labels for the current week. */
export function currentWeek(): { label: string; key: string }[] {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((label, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    return { label, key: dayKey(day) };
  });
}
