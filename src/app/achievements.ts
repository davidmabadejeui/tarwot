import { useSyncExternalStore } from 'react';
import { allCourses, subscribeCourses } from '../data/courseImport';
import { completedLessons, subscribe as subscribeProgress } from './progress';
import { currentStreak, dayKey, studyHoursSnapshot, subscribe as subscribeHours } from './studyHours';
import { subscribe as subscribeProjects, userProjects } from './portfolioProjects';
import { showToast } from './toast';

const STORAGE_KEY = 'tarwot.achievements.v1';

/** A module is a contiguous group of four lessons inside a course. */
export const MODULE_SIZE = 4;
export const LEVEL_STEP = 400;

export type TrophyCategory = 'module' | 'course' | 'streak' | 'portfolio' | 'lesson';
export type TrophyTier = 'bronze' | 'silver' | 'gold' | 'platinum';
export type TrophyIcon = 'trophy' | 'fire' | 'verified' | 'target' | 'layers' | 'trend' | 'book';

export type TrophyDef = {
  id: string;
  name: string;
  category: TrophyCategory;
  tier: TrophyTier;
  threshold: number;
  requirement: string;
  description: string;
  xp: number;
  icon: TrophyIcon;
  tone: 'orange' | 'cyan';
};

export const CATEGORY_LABELS: Record<TrophyCategory, string> = {
  module: 'Modules',
  course: 'Courses',
  streak: 'Streaks',
  portfolio: 'Portfolio',
  lesson: 'Lessons',
};

export const TIER_LABELS: Record<TrophyTier, string> = {
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
  platinum: 'Platinum',
};

/** Tiered trophies: every milestone has number thresholds for Bronze → Platinum. */
export const TROPHIES: TrophyDef[] = [
  // Module milestones (4 lessons per module)
  {
    id: 'module-1',
    name: 'Module Finisher',
    category: 'module',
    tier: 'bronze',
    threshold: 1,
    requirement: 'Finish 1 module',
    description: 'Complete every lesson in a four-lesson module.',
    xp: 100,
    icon: 'layers',
    tone: 'cyan',
  },
  {
    id: 'module-3',
    name: 'Module Maven',
    category: 'module',
    tier: 'silver',
    threshold: 3,
    requirement: 'Finish 3 modules',
    description: 'Build momentum across three completed modules.',
    xp: 250,
    icon: 'layers',
    tone: 'cyan',
  },
  {
    id: 'module-6',
    name: 'Module Architect',
    category: 'module',
    tier: 'gold',
    threshold: 6,
    requirement: 'Finish 6 modules',
    description: 'Half a full curriculum of modules under your belt.',
    xp: 450,
    icon: 'layers',
    tone: 'orange',
  },
  {
    id: 'module-12',
    name: 'Curriculum Master',
    category: 'module',
    tier: 'platinum',
    threshold: 12,
    requirement: 'Finish 12 modules',
    description: 'Master twelve complete modules across your tracks.',
    xp: 800,
    icon: 'trophy',
    tone: 'cyan',
  },

  // Course milestones
  {
    id: 'course-1',
    name: 'Course Graduate',
    category: 'course',
    tier: 'bronze',
    threshold: 1,
    requirement: 'Complete 1 course',
    description: 'Finish every lesson in a course and earn your first graduate trophy.',
    xp: 200,
    icon: 'verified',
    tone: 'orange',
  },
  {
    id: 'course-3',
    name: 'Track Specialist',
    category: 'course',
    tier: 'silver',
    threshold: 3,
    requirement: 'Complete 3 courses',
    description: 'Complete three full courses across your learning tracks.',
    xp: 500,
    icon: 'verified',
    tone: 'cyan',
  },
  {
    id: 'course-6',
    name: 'Polymath',
    category: 'course',
    tier: 'gold',
    threshold: 6,
    requirement: 'Complete 6 courses',
    description: 'Show range by graduating from six complete courses.',
    xp: 900,
    icon: 'trophy',
    tone: 'orange',
  },
  {
    id: 'course-10',
    name: 'TARWOT Legend',
    category: 'course',
    tier: 'platinum',
    threshold: 10,
    requirement: 'Complete 10 courses',
    description: 'The highest course milestone: ten courses completed end to end.',
    xp: 1500,
    icon: 'trophy',
    tone: 'cyan',
  },

  // Streak milestones
  {
    id: 'streak-3',
    name: 'Daily Spark',
    category: 'streak',
    tier: 'bronze',
    threshold: 3,
    requirement: 'Study 3 days in a row',
    description: 'Keep a three-day learning streak alive.',
    xp: 100,
    icon: 'fire',
    tone: 'orange',
  },
  {
    id: 'streak-7',
    name: 'Week Warrior',
    category: 'streak',
    tier: 'silver',
    threshold: 7,
    requirement: 'Study 7 days in a row',
    description: 'A full week of consecutive study sessions.',
    xp: 250,
    icon: 'fire',
    tone: 'orange',
  },
  {
    id: 'streak-14',
    name: 'Unstoppable',
    category: 'streak',
    tier: 'gold',
    threshold: 14,
    requirement: 'Study 14 days in a row',
    description: 'Two uninterrupted weeks of showing up.',
    xp: 500,
    icon: 'fire',
    tone: 'orange',
  },
  {
    id: 'streak-30',
    name: 'Iron Habit',
    category: 'streak',
    tier: 'platinum',
    threshold: 30,
    requirement: 'Study 30 days in a row',
    description: 'Thirty straight days of learning — a true habit.',
    xp: 1000,
    icon: 'fire',
    tone: 'orange',
  },

  // Portfolio upload milestones
  {
    id: 'portfolio-1',
    name: 'First Showcase',
    category: 'portfolio',
    tier: 'bronze',
    threshold: 1,
    requirement: 'Upload 1 portfolio project',
    description: 'Save your first project to your public portfolio.',
    xp: 100,
    icon: 'trophy',
    tone: 'cyan',
  },
  {
    id: 'portfolio-3',
    name: 'Portfolio Builder',
    category: 'portfolio',
    tier: 'silver',
    threshold: 3,
    requirement: 'Upload 3 portfolio projects',
    description: 'Show three pieces of work in your portfolio.',
    xp: 250,
    icon: 'layers',
    tone: 'cyan',
  },
  {
    id: 'portfolio-5',
    name: 'Showcase Curator',
    category: 'portfolio',
    tier: 'gold',
    threshold: 5,
    requirement: 'Upload 5 portfolio projects',
    description: 'Curate a five-project body of work.',
    xp: 450,
    icon: 'trophy',
    tone: 'cyan',
  },
  {
    id: 'portfolio-10',
    name: 'Master Showcase',
    category: 'portfolio',
    tier: 'platinum',
    threshold: 10,
    requirement: 'Upload 10 portfolio projects',
    description: 'Ten published projects — a complete portfolio.',
    xp: 800,
    icon: 'trophy',
    tone: 'orange',
  },

  // Lesson milestones
  {
    id: 'lesson-1',
    name: 'First Steps',
    category: 'lesson',
    tier: 'bronze',
    threshold: 1,
    requirement: 'Complete 1 lesson',
    description: 'Finish your first lesson and start the scoreboard.',
    xp: 50,
    icon: 'target',
    tone: 'orange',
  },
  {
    id: 'lesson-10',
    name: 'Curious Mind',
    category: 'lesson',
    tier: 'silver',
    threshold: 10,
    requirement: 'Complete 10 lessons',
    description: 'Ten lessons completed across your courses.',
    xp: 150,
    icon: 'trend',
    tone: 'cyan',
  },
  {
    id: 'lesson-25',
    name: 'Dedicated Learner',
    category: 'lesson',
    tier: 'gold',
    threshold: 25,
    requirement: 'Complete 25 lessons',
    description: 'Twenty-five lessons completed and counting.',
    xp: 300,
    icon: 'book',
    tone: 'orange',
  },
  {
    id: 'lesson-50',
    name: 'Knowledge Seeker',
    category: 'lesson',
    tier: 'platinum',
    threshold: 50,
    requirement: 'Complete 50 lessons',
    description: 'Fifty lessons finished — lifelong learning in action.',
    xp: 500,
    icon: 'book',
    tone: 'cyan',
  },
];

export type AchievementStats = {
  lessons: number;
  modules: number;
  courses: number;
  streak: number;
  projects: number;
  studyHours: number;
  xp: number;
  level: number;
  levelXp: number;
  nextLevelXp: number;
};

export type Trophy = TrophyDef & {
  unlocked: boolean;
  unlockedOn?: string;
  progress: number;
};

export type AchievementsSnapshot = {
  stats: AchievementStats;
  trophies: Trophy[];
  unlockedCount: number;
  total: number;
  nextTrophy?: Trophy;
};

function load(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (TROPHIES.some((trophy) => trophy.id === key) && typeof value === 'string') result[key] = value;
    }
    return result;
  } catch {
    return {};
  }
}

let unlocked: Record<string, string> = load();
const listeners = new Set<() => void>();
let snapshot: AchievementsSnapshot;

function emit(): void {
  for (const listener of listeners) listener();
}

function persist(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(unlocked));
  } catch {
    /* storage can be unavailable in private mode — trophies stay in memory */
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Current milestone counts derived from real product state. */
export function getStats(): AchievementStats {
  const done = new Set(completedLessons());
  const courses = allCourses();
  let modules = 0;
  let finishedCourses = 0;

  for (const course of courses) {
    if (course.lessons.length === 0) continue;
    const completedInCourse = course.lessons.filter((lesson) =>
      done.has(`${course.slug}/${lesson.slug}`),
    ).length;
    if (completedInCourse === course.lessons.length) finishedCourses += 1;

    for (let start = 0; start + MODULE_SIZE <= course.lessons.length; start += MODULE_SIZE) {
      const chunk = course.lessons.slice(start, start + MODULE_SIZE);
      if (chunk.every((lesson) => done.has(`${course.slug}/${lesson.slug}`))) modules += 1;
    }
  }

  const hours = studyHoursSnapshot();
  const streak = currentStreak(hours);
  const studyHours = Object.values(hours).reduce((sum, value) => sum + value, 0);
  const projects = userProjects().length;
  const lessonXp = done.size * 10;
  const trophyXp = TROPHIES.reduce(
    (sum, trophy) => sum + (unlocked[trophy.id] ? trophy.xp : 0),
    0,
  );
  const xp = lessonXp + trophyXp;

  return {
    lessons: done.size,
    modules,
    courses: finishedCourses,
    streak,
    projects,
    studyHours: Number(studyHours.toFixed(1)),
    xp,
    level: Math.floor(xp / LEVEL_STEP) + 1,
    levelXp: xp % LEVEL_STEP,
    nextLevelXp: LEVEL_STEP,
  };
}

function progressFor(category: TrophyCategory, stats: AchievementStats): number {
  switch (category) {
    case 'module':
      return stats.modules;
    case 'course':
      return stats.courses;
    case 'streak':
      return stats.streak;
    case 'portfolio':
      return stats.projects;
    case 'lesson':
      return stats.lessons;
  }
}

/** Re-evaluates all trophy thresholds and awards new unlocks. */
function sync(notify: boolean): void {
  const stats = getStats();
  const earned: TrophyDef[] = [];

  for (const trophy of TROPHIES) {
    if (!unlocked[trophy.id] && progressFor(trophy.category, stats) >= trophy.threshold) {
      unlocked[trophy.id] = dayKey();
      earned.push(trophy);
    }
  }
  if (earned.length) persist();

  const trophies: Trophy[] = TROPHIES.map((trophy) => ({
    ...trophy,
    unlocked: Boolean(unlocked[trophy.id]),
    unlockedOn: unlocked[trophy.id],
    progress: Math.min(progressFor(trophy.category, stats), trophy.threshold),
  }));
  const unlockedCount = trophies.filter((trophy) => trophy.unlocked).length;
  // Nearest locked trophy by how close the user is to its threshold.
  const nextTrophy = trophies
    .filter((trophy) => !trophy.unlocked)
    .sort(
      (a, b) =>
        a.progress / a.threshold - b.progress / b.threshold ||
        a.threshold - b.threshold,
    )[0];

  snapshot = { stats, trophies, unlockedCount, total: trophies.length, nextTrophy };
  emit();

  if (notify && earned.length) {
    showToast(
      earned.length === 1
        ? `Trophy unlocked: ${earned[0].name} (${TIER_LABELS[earned[0].tier]})`
        : `${earned.length} trophies unlocked: ${earned.map((trophy) => trophy.name).join(', ')}`,
    );
  }
}

export function getSnapshot(): AchievementsSnapshot {
  return snapshot;
}

// Initial evaluation is silent; later store changes announce new trophies.
sync(false);
subscribeProgress(() => sync(true));
subscribeHours(() => sync(true));
subscribeProjects(() => sync(true));
subscribeCourses(() => sync(true));

/** Reactive trophy hall state for screens. */
export function useAchievements(): AchievementsSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/** Short display date, e.g. "Unlocked Dec 26". */
export function formatUnlockDate(value?: string): string {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (Number.isNaN(date.getTime())) return '';
  const label = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `Unlocked ${label}`;
}
