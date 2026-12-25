import { COURSES } from './catalog';
import type { Course, CourseTag, LessonMeta, LessonType } from './catalog';

/**
 * Course import pipeline.
 *
 * The browser-only V1 app accepts plain-text course documents (.txt/.md) and
 * JSON course documents (.json). Markdown is the simplest authoring format:
 *
 *   # Course Title
 *   Tag: UI/UX Design
 *   Level: Beginner
 *   Duration: 45m
 *   Description: One sentence about the course.
 *
 *   ## Lesson 1: Getting started (12 min, reading)
 *   ## Lesson 2: The next step (15 min, video)
 *
 * JSON accepts a single course object, an array of courses, or { courses: [...] }.
 * Imported courses are persisted in localStorage and merged into the catalog.
 */

const STORAGE_KEY = 'tarwot.imported-courses.v1';
const CHANGE_EVENT = 'tarwot.imported-courses-change';

export type CourseImportResult = {
  format: 'json' | 'markdown' | 'text';
  courses: Course[];
  errors: string[];
  warnings: string[];
};

type ImportSummary = {
  added: number;
  skipped: number;
  courses: Course[];
};

let cache: Course[] | null = null;
let memoryCourses: Course[] = [];
const listeners = new Set<() => void>();

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'course';
}

function clean(value: string): string {
  return value
    .replace(/^\s*[-*]\s+/, '')
    .replace(/^\s*(?:lesson\s*\d+(?:\.\d+)*\s*[:\-.]?\s*|\d+(?:\.\d+)*[.)]\s+)/i, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();
}

function normaliseTag(value: unknown): CourseTag {
  const text = String(value ?? '').toLowerCase();
  if (/graphic|vector|illustration|brand/.test(text)) return 'graphic';
  if (/cod|dev|engineer|technical|tech/.test(text)) return 'coding';
  return 'ui';
}

function normaliseLevel(value: unknown): Course['level'] {
  const text = String(value ?? '').toLowerCase();
  if (text.startsWith('adv')) return 'Advanced';
  if (text.startsWith('beg')) return 'Beginner';
  return 'Intermediate';
}

function normaliseType(value: unknown): LessonType {
  const text = String(value ?? '').toLowerCase();
  if (text.includes('video')) return 'video';
  if (text.includes('exercise') || text.includes('quiz') || text.includes('practice')) return 'exercise';
  return 'reading';
}

function readMinutes(value: unknown, fallback: number): number {
  const parsed = typeof value === 'number' ? value : Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function formatMeta(course: Pick<Course, 'lessons' | 'level'>): string {
  return `${course.lessons.length} Lessons · ${course.level}`;
}

function lessonFromText(value: string, index: number, courseSlug: string): LessonMeta | null {
  let title = clean(value);
  if (!title || /^(?:description|lessons?|modules?|curriculum|sections?)\b/i.test(title)) return null;

  let minutes = 12 + (index % 3) * 3;
  const minutesMatch = title.match(/\(?\s*(\d+)\s*(?:mins?|minutes)\s*\)?/i);
  if (minutesMatch) {
    minutes = Number.parseInt(minutesMatch[1], 10);
    title = title.replace(minutesMatch[0], '').trim();
  }

  let type: LessonType = 'reading';
  const leadingType = title.match(/^\(\s*(video|reading|exercise|quiz|practice)\s*\)\s*/i);
  const trailingType = title.match(/\(?\s*(video|reading|exercise|quiz|practice)\s*\)?\s*$/i);
  const typeMatch = leadingType ?? trailingType;
  if (typeMatch) {
    type = normaliseType(typeMatch[1]);
    title = title.replace(typeMatch[0], '').trim();
  }

  title = title.replace(/[\s\-–—:,]+$/, '').trim();
  if (!title) return null;
  return { slug: `${courseSlug}-${index + 1}`, title, minutes, type };
}

function lessonFromJson(value: unknown, index: number, courseSlug: string): LessonMeta | null {
  if (typeof value === 'string') return lessonFromText(value, index, courseSlug);
  if (!value || typeof value !== 'object') return null;

  const record = value as Record<string, unknown>;
  const title = String(record.title ?? record.name ?? '').trim();
  if (!title) return null;

  const explicitSlug = String(record.slug ?? '').trim();
  const slug = explicitSlug
    ? explicitSlug.startsWith(courseSlug)
      ? slugify(explicitSlug)
      : `${courseSlug}-${slugify(explicitSlug)}`
    : `${courseSlug}-${index + 1}`;

  return {
    slug,
    title,
    minutes: readMinutes(record.minutes ?? record.duration, 12),
    type: normaliseType(record.type ?? record.format),
  };
}

function courseFromJson(value: unknown): Course | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  const title = String(record.title ?? record.name ?? '').trim();
  if (!title) return null;

  const slug = slugify(String(record.slug ?? title));
  const rawLessons = Array.isArray(record.lessons) ? record.lessons : [];
  const lessons = rawLessons
    .map((lesson, index) => lessonFromJson(lesson, index, slug))
    .filter((lesson): lesson is LessonMeta => lesson !== null);
  if (lessons.length === 0) return null;

  const level = normaliseLevel(record.level);
  const rawTag = String(record.label ?? record.tag ?? record.category ?? '').trim();
  const description = String(record.description ?? record.summary ?? '').trim();
  const duration = String(record.duration ?? '').trim() || `${lessons.length * 12} mins`;
  return {
    slug,
    title,
    tag: normaliseTag(rawTag),
    label: rawTag || undefined,
    duration,
    level,
    description: description || `A ${level.toLowerCase()} course with ${lessons.length} lessons.`,
    meta: String(record.meta ?? '').trim() || formatMeta({ lessons, level }),
    lessons,
  };
}

function courseFromDocument(text: string): Course | null {
  const lines = text.split(/\r?\n/);
  const metadata = new Map<string, string>();
  const lessonLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const field = trimmed.match(/^(?:[-*]\s*)?(?:course\s+)?(title|name|tag|category|duration|level|description|summary)\s*[:—–-]\s*(.+)$/i);
    if (field) {
      metadata.set(field[1].toLowerCase(), field[2].trim());
      continue;
    }

    const heading = trimmed.match(/^#{1,4}\s+(.+)$/);
    if (heading && !/^(overview|description|about|resources|introduction|lessons?|modules?|curriculum|sections?|part\s+\d|module\s+\d)\b/i.test(heading[1])) {
      if (/^#{2,4}\s/.test(trimmed) || /lesson\s*\d+/i.test(heading[1])) {
        lessonLines.push(heading[1]);
      }
      continue;
    }

    if (/^(?:lesson\s*\d+\s*[:\-.]?\s*|\d+[.)]\s+|[-*]\s+)/i.test(trimmed)) {
      lessonLines.push(trimmed);
    }
  }

  const headingTitle = lines
    .map((line) => line.match(/^#\s+(.+)$/)?.[1]?.trim())
    .find((value): value is string => Boolean(value));
  const title = clean(metadata.get('title') ?? metadata.get('name') ?? headingTitle ?? '')
    .replace(/^course\s*[:•\-–—]?\s*/i, '');
  if (!title) return null;

  const slug = slugify(title);
  const lessons = lessonLines
    .map((line, index) => lessonFromText(line, index, slug))
    .filter((lesson): lesson is LessonMeta => lesson !== null);
  if (lessons.length === 0) return null;

  const level = normaliseLevel(metadata.get('level'));
  const rawTag = metadata.get('tag') ?? metadata.get('category') ?? '';
  const description = metadata.get('description') ?? metadata.get('summary') ?? '';
  const duration = metadata.get('duration') ?? '';
  return {
    slug,
    title,
    tag: normaliseTag(rawTag),
    label: rawTag || undefined,
    duration: duration || `${lessons.length * 12} mins`,
    level,
    description: description || `A ${level.toLowerCase()} course with ${lessons.length} lessons.`,
    meta: formatMeta({ lessons, level }),
    lessons,
  };
}

/** Parse a course document without changing app state. */
export function parseCourseDocument(raw: string, fileName = ''): CourseImportResult {
  const text = raw.replace(/^\uFEFF/, '');
  const extension = fileName.split('.').pop()?.toLowerCase() ?? '';
  const warnings: string[] = [];
  const errors: string[] = [];

  if (extension === 'json' || /^\s*[\[{]/.test(text)) {
    try {
      const parsed = JSON.parse(text) as unknown;
      const values = Array.isArray(parsed)
        ? parsed
        : parsed && typeof parsed === 'object' && 'courses' in parsed
          ? (parsed as { courses: unknown }).courses
          : [parsed];
      const courses = (Array.isArray(values) ? values : [values])
        .map(courseFromJson)
        .filter((course): course is Course => course !== null);
      if (courses.length === 0) errors.push('The JSON file does not contain a course with titled lessons.');
      return { format: 'json', courses, errors, warnings };
    } catch {
      errors.push('This JSON file could not be read. Check its formatting and try again.');
      return { format: 'json', courses: [], errors, warnings };
    }
  }

  const course = courseFromDocument(text);
  if (!course) {
    errors.push('We could not find a course title and lessons in this document.');
    return { format: extension === 'md' || extension === 'markdown' ? 'markdown' : 'text', courses: [], errors, warnings };
  }

  if (!metadataHas(text, 'duration')) warnings.push('No duration was found; one was estimated from the lesson count.');
  if (!metadataHas(text, 'tag')) warnings.push('No tag was found; the course was filed under UI/UX Design.');
  if (!metadataHas(text, 'level')) warnings.push('No level was found; the course was marked Intermediate.');

  return {
    format: extension === 'md' || extension === 'markdown' ? 'markdown' : 'text',
    courses: [course],
    errors,
    warnings,
  };
}

function metadataHas(text: string, key: string): boolean {
  return new RegExp(`(?:^|\\n)\\s*(?:[-*]\\s*)?(?:course\\s+)?${key}\\s*[:—–-]`, 'i').test(text);
}

function readStored(): Course[] {
  if (typeof window === 'undefined') return memoryCourses;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return memoryCourses;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return memoryCourses;
    return parsed
      .map(courseFromJson)
      .filter((course): course is Course => course !== null);
  } catch {
    return memoryCourses;
  }
}

function emit(): void {
  cache = null;
  for (const listener of listeners) listener();
}

/** Reactive catalog that includes built-in and imported courses. */
export function allCourses(): Course[] {
  if (!cache) {
    const builtInSlugs = new Set(COURSES.map((course) => course.slug));
    cache = [...COURSES, ...readStored().filter((course) => !builtInSlugs.has(course.slug))];
  }
  return cache;
}

export function findCourse(slug: string | undefined): Course | undefined {
  if (!slug) return undefined;
  return allCourses().find((course) => course.slug === slug);
}

/** Built-in courses use the fixed Figma designs; imported documents render dynamically. */
export function isImportedCourse(course: Course): boolean {
  return !COURSES.some((builtIn) => builtIn.slug === course.slug);
}

export function subscribeCourses(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Store parsed courses. Existing slugs are skipped so re-imports are idempotent. */
export function addImportedCourses(courses: Course[]): ImportSummary {
  const stored = readStored();
  const known = new Set([...COURSES, ...stored].map((course) => course.slug));
  const added: Course[] = [];
  let skipped = 0;

  for (const course of courses) {
    if (known.has(course.slug)) {
      skipped += 1;
      continue;
    }
    known.add(course.slug);
    added.push(course);
  }

  if (added.length > 0) {
    const next = [...stored, ...added];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage can be unavailable; imported courses stay in memory for this session */
      memoryCourses = next;
    }
    emit();
  }

  return { added: added.length, skipped, courses: added };
}

export function clearImportedCourses(): void {
  memoryCourses = [];
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore unavailable storage */
  }
  emit();
}
