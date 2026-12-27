import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'tarwot.study-hours.v1';
const SLOT_STORAGE_KEY = 'tarwot.study-hours.slots.v1';

/** Local calendar day in YYYY-MM-DD form. */
export function dayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function slotKey(date = new Date()): string {
  const bucket = Math.floor(date.getHours() / 4) * 4;
  return `${dayKey(date)}T${String(bucket).padStart(2, '0')}`;
}

export type StudyHours = Record<string, number>;

let state: StudyHours = load(STORAGE_KEY);
let slotState: StudyHours = load(SLOT_STORAGE_KEY);
const listeners = new Set<() => void>();

function load(key: string): StudyHours {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: StudyHours = {};
    for (const [k, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === 'number' && Number.isFinite(value) && value > 0) result[k] = value;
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
    window.localStorage.setItem(SLOT_STORAGE_KEY, JSON.stringify(slotState));
  } catch {
    /* storage can be unavailable in private mode ? study hours stay in memory */
  }
}

/** Adds studied minutes to the current local day and 4-hour slot. */
export function addStudyMinutes(minutes: number, date = new Date()): void {
  if (!Number.isFinite(minutes) || minutes <= 0) return;
  const key = dayKey(date);
  const sk = slotKey(date);
  const hours = minutes / 60;
  state = { ...state, [key]: Number(((state[key] ?? 0) + hours).toFixed(3)) };
  slotState = { ...slotState, [sk]: Number(((slotState[sk] ?? 0) + hours).toFixed(3)) };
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

export function studyHourSlotsSnapshot(): StudyHours {
  return slotState;
}

export function useStudyHours(): StudyHours {
  return useSyncExternalStore(subscribe, studyHoursSnapshot, studyHoursSnapshot);
}

export function useStudyHourSlots(): StudyHours {
  return useSyncExternalStore(subscribe, studyHourSlotsSnapshot, studyHourSlotsSnapshot);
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

export type VelocitySlot = { label: string; keys: string[]; kind: 'slot' | 'day' };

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

export function currentVelocity(range: 'daily' | 'weekly' | 'monthly', now = new Date()): VelocitySlot[] {
  if (range === 'daily') {
    const today = dayKey(now);
    return [0, 4, 8, 12, 16, 20].map((hour) => {
      const end = hour + 4;
      const label = `${hour % 12 === 0 ? 12 : hour % 12}${hour < 12 ? 'a' : 'p'}`;
      return { label, keys: [`${today}T${String(hour).padStart(2, '0')}`], kind: 'slot' as const };
    });
  }
  if (range === 'monthly') {
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const slots: VelocitySlot[] = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(now.getFullYear(), now.getMonth(), day);
      slots.push({ label: String(day), keys: [dayKey(date)], kind: 'day' });
    }
    return slots;
  }
  return currentWeek().map((day) => ({ label: day.label, keys: [day.key], kind: 'day' as const }));
}
