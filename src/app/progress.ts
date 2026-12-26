import { useSyncExternalStore } from 'react';
import { CONTINUE_COURSE_SLUG, tagLabel } from '../data/catalog';
import type { Course } from '../data/catalog';
import { allCourses } from '../data/courseImport';
import { useCourses } from './courses';
import { useOnboarding } from './onboarding';
import { addStudyMinutes } from './studyHours';

const STORAGE_KEY = 'tarwot.progress.v1';

/** New users start with no completed lessons so the Figma empty states appear. */
function defaults(): string[] {
  return [];
}

function load(): string[] {
  if (typeof window === 'undefined') return defaults();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults();
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return defaults();
    return parsed.filter((value): value is string => typeof value === 'string');
  } catch {
    return defaults();
  }
}

let completed: string[] = load();
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  } catch {
    /* storage can be unavailable in private mode — progress just stays in memory */
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Non-reactive snapshot of completed lesson keys. */
export function completedLessons(): string[] {
  return completed;
}

export function lessonKey(courseSlug: string, lessonSlug: string): string {
  return `${courseSlug}/${lessonSlug}`;
}

/** Adds a lesson to the completed list (no-op when already there). */
export function completeLesson(courseSlug: string, lessonSlug: string): void {
  const key = lessonKey(courseSlug, lessonSlug);
  if (completed.includes(key)) return;
  completed = [...completed, key];
  persist();
  const lesson = allCourses()
    .find((course) => course.slug === courseSlug)
    ?.lessons.find((entry) => entry.slug === lessonSlug);
  if (lesson) addStudyMinutes(lesson.minutes);
  emit();
}

/** Removes a lesson from the completed list. */
export function uncompleteLesson(courseSlug: string, lessonSlug: string): void {
  const key = lessonKey(courseSlug, lessonSlug);
  if (!completed.includes(key)) return;
  completed = completed.filter((entry) => entry !== key);
  persist();
  emit();
}

export function toggleLesson(courseSlug: string, lessonSlug: string, done?: boolean): boolean {
  const key = lessonKey(courseSlug, lessonSlug);
  const isDone = done ?? !completed.includes(key);
  if (isDone) completeLesson(courseSlug, lessonSlug);
  else uncompleteLesson(courseSlug, lessonSlug);
  return isDone;
}

export function isComplete(courseSlug: string, lessonSlug: string): boolean {
  return completed.includes(lessonKey(courseSlug, lessonSlug));
}

/** Reactive list of completed lesson keys. */
export function useCompleted(): string[] {
  return useSyncExternalStore(subscribe, () => completed, () => completed);
}

export function useCourseProgress(courseSlug: string): {
  done: number;
  total: number;
  percent: number;
  nextLesson?: string;
} {
  const list = useCompleted();
  const courses = useCourses();
  const course = courses.find((entry) => entry.slug === courseSlug);
  if (!course) return { done: 0, total: 0, percent: 0 };

  const doneSlugs = new Set(
    list.filter((key) => key.startsWith(`${courseSlug}/`)).map((key) => key.slice(courseSlug.length + 1)),
  );
  const total = course.lessons.length;
  const done = course.lessons.filter((lesson) => doneSlugs.has(lesson.slug)).length;
  const next = course.lessons.find((lesson) => !doneSlugs.has(lesson.slug));

  return {
    done,
    total,
    percent: total === 0 ? 0 : (done / total) * 100,
    nextLesson: next?.slug,
  };
}

/** Course to resume: a started course, then the onboarding skill, then the Figma default. */
export function useActiveCourse(): Course | undefined {
  const list = useCompleted();
  const courses = useCourses();
  const onboarding = useOnboarding();
  const started = courses.filter((course) =>
    list.some((key) => key.startsWith(`${course.slug}/`)),
  );
  if (started.length > 0) {
    return started.find((course) => course.slug === CONTINUE_COURSE_SLUG) ?? started[0];
  }
  for (const skill of onboarding.skills) {
    const match = courses.find((course) =>
      (course.label ?? tagLabel(course.tag)).toLowerCase() === skill.toLowerCase(),
    );
    if (match) return match;
  }
  return courses.find((course) => course.slug === CONTINUE_COURSE_SLUG);
}

/** Total lessons completed across every course. */
export function useTotals(): { lessons: number; courses: number } {
  const list = useCompleted();
  const courses = useCourses();
  const byCourse = new Map<string, number>();
  for (const key of list) {
    const [slug] = key.split('/');
    byCourse.set(slug, (byCourse.get(slug) ?? 0) + 1);
  }
  let complete = 0;
  for (const course of courses) {
    if ((byCourse.get(course.slug) ?? 0) === course.lessons.length) complete += 1;
  }
  return { lessons: list.length, courses: complete };
}
