export type CourseTag = 'ui' | 'coding' | 'graphic';

export type LessonType = 'video' | 'reading' | 'exercise';

export type LessonMeta = {
  slug: string;
  title: string;
  minutes: number;
  type: LessonType;
};

export type Course = {
  slug: string;
  title: string;
  tag: CourseTag;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  /** Original category label for imported courses, e.g. "Video Editing". */
  label?: string;
  /** Short line used on cards, e.g. "6 Lessons · Intermediate". */
  meta: string;
  lessons: LessonMeta[];
};

const TAG_LABELS: Record<CourseTag, string> = {
  ui: 'UI/UX Design',
  coding: 'Coding',
  graphic: 'Graphic Design',
};

const COURSE_LABELS: Record<string, string> = {
  'complete-video-editing-zero-to-pro': 'Video Editing',
};

export function tagLabel(tag: CourseTag): string {
  return TAG_LABELS[tag];
}

/** Builds a lesson list from compact titles + a default type/length. */
function lessons(
  course: string,
  titles: string[],
  type: LessonType = 'reading',
  minutes = 12,
): LessonMeta[] {
  return titles.map((title, index) => ({
    slug: `${course}-${index + 1}`,
    title,
    minutes: minutes + (index % 3) * 3,
    type,
  }));
}

export const TYPOGRAPHY_LESSONS = lessons(
  'typography-hierarchy',
  [
    'Font Pairing Principles',
    'Vertical Rhythm & Leading',
    'Micro-copy & Text Scale Ratios',
    'Responsive Display Typography',
    'Optical sizing and tracking',
    'Line length: the 45–75 character rule',
    'Pairing display and body faces',
    'Weight contrast without noise',
    'Fluid type with clamp()',
    'Type on dense data screens',
    'Accessible contrast for small text',
    'Casing, numerals and tabular data',
    'Widows, orphans and ragging',
    'Responsive breakpoints for type',
    'Case study: a settings screen',
    'Case study: a dashboard header',
    'Case study: mobile long-form',
    'Auditing an existing product',
    'Building a type token set',
    'Documenting the scale',
    'Critique: three common failures',
    'Migrating without a redesign',
    'Measuring readability',
    'Shipping the system',
  ],
);

const VIDEO_EDITING_LESSONS = lessons(
  'complete-video-editing-zero-to-pro',
  [
    'Basic Elements of Video Editing, Frame Rates & Aspect Ratios',
    'Shot Continuity, Action Cuts & Mobile Timeline Mechanics',
    'Pacing, Hook Structure & Kinetic Captions on Mobile',
    'Mobile Sound Polish, Color Presets & Exporting for Social Feeds',
    'DaVinci Resolve Free Workspace Architecture & Media Management',
    'Source/Timeline Editing, Essential Shortcuts & Rough Cuts',
    'Talking-Head Pacing, B-Roll Integration & L/J Cuts',
    'Transform Keyframes, Speed Ramping & Basic Titles in Resolve',
    'Rhythm, Montage & Intro to Node-Based Fusion Graphics',
    'Color Correction vs. Color Grading, Scopes & Node Trees',
    'Narrative Structure, Scene Pacing & Documentary Assembly',
    'Audio Post-Production & Mixing in Fairlight',
    'Mastering, Codecs, Delivery Specs & Exports',
    'Curating & Editing a High-Impact Showreel',
    'Hosting Your Portfolio & Presenting Case Studies',
    'Landing Clients, Pricing, Revisions & Professional Handoff',
  ],
  'exercise',
  30,
);

export const COURSES: Course[] = [
  {
    slug: 'complete-video-editing-zero-to-pro',
    title: 'Complete Video Editing (Zero-to-Pro)',
    tag: 'ui',
    label: 'Video Editing',
    duration: '8h',
    level: 'Beginner',
    description:
      'A zero-cost, 16-lesson video editing curriculum using CapCut/VN and DaVinci Resolve Free. Build a job-ready 5-piece portfolio across social video, YouTube, commercial, documentary, and showreel work.',
    meta: '16 Lessons · Beginner',
    lessons: VIDEO_EDITING_LESSONS,
  },
  {
    slug: 'typography-hierarchy',
    title: 'Typography Hierarchy & Readability',
    tag: 'ui',
    duration: '2h 15m',
    level: 'Intermediate',
    description:
      'Master scale ratio systems, vertical grid cadence, and dynamic line-length controls across multi-platform layouts.',
    meta: '24 Lessons · Intermediate',
    lessons: TYPOGRAPHY_LESSONS,
  },
  {
    slug: 'design-tokens',
    title: 'Design Tokens & Component Architecture',
    tag: 'ui',
    duration: '45m',
    level: 'Intermediate',
    description:
      'Synchronize design systems between Figma variants and programmatic CSS theme variables.',
    meta: '6 Lessons · Intermediate',
    lessons: lessons(
      'design-tokens',
      [
        'What a token actually is',
        'Naming that survives a redesign',
        'Primitive vs semantic layers',
        'Theming with CSS variables',
        'Syncing Figma to code',
        'Versioning and publishing',
      ],
      'reading',
      9,
    ),
  },
  {
    slug: 'css-grids',
    title: 'Expansive Interactive Canvas Featuring CSS Grids',
    tag: 'coding',
    duration: '1h 20m',
    level: 'Advanced',
    description:
      'Learn advanced CSS subgrid mechanics and dynamic responsive layout breakpoints without shift.',
    meta: '8 Lessons · Advanced',
    lessons: lessons(
      'css-grids',
      [
        'Grid mental model',
        'Explicit vs implicit tracks',
        'minmax() and auto-fit',
        'Subgrid alignment',
        'Named lines and areas',
        'Container queries + grid',
        'Canvas-style layouts',
        'Reflowing without jank',
      ],
      'exercise',
      11,
    ),
  },
  {
    slug: 'vector-precision',
    title: 'Enhanced Vector Precision: Mastering Beziers and Curves',
    tag: 'graphic',
    duration: '30m',
    level: 'Beginner',
    description:
      'Master pen-tool node placement, vector network topology, and crisp SVG export optimization.',
    meta: '4 Lessons · Beginner',
    lessons: lessons(
      'vector-precision',
      ['Node placement', 'Handle ratios', 'Joins and caps', 'Exporting crisp SVG'],
      'video',
      7,
    ),
  },
  {
    slug: 'motion-systems',
    title: 'Motion Systems & Micro-interactions',
    tag: 'ui',
    duration: '1h 05m',
    level: 'Intermediate',
    description:
      'Design a motion language with shared easing, duration and choreography tokens that feel calm at any speed.',
    meta: '5 Lessons · Intermediate',
    lessons: lessons(
      'motion-systems',
      ['Easing that feels right', 'Duration scales', 'Enter and exit choreography', 'Motion tokens', 'Reduced motion done well'],
      'reading',
      13,
    ),
  },
  {
    slug: 'color-systems',
    title: 'Color Systems & Accessible Contrast',
    tag: 'ui',
    duration: '50m',
    level: 'Beginner',
    description:
      'Build a defensible palette, map semantic roles, and keep every pairing above WCAG AA without flattening the brand.',
    meta: '5 Lessons · Beginner',
    lessons: lessons(
      'color-systems',
      ['Palette foundations', 'Semantic roles', 'Contrast maths', 'Dark surfaces', 'Auditing a product'],
      'reading',
      10,
    ),
  },
  {
    slug: 'react-patterns',
    title: 'Composable React Patterns',
    tag: 'coding',
    duration: '1h 40m',
    level: 'Advanced',
    description:
      'Compound components, headless primitives and state machines that keep screens thin and predictable.',
    meta: '7 Lessons · Advanced',
    lessons: lessons(
      'react-patterns',
      ['Compound components', 'Headless primitives', 'State machines', 'Context boundaries', 'Render performance', 'Testing behaviour', 'Shipping a kit'],
      'exercise',
      14,
    ),
  },
  {
    slug: 'responsive-type',
    title: 'Responsive Type Scales',
    tag: 'graphic',
    duration: '35m',
    level: 'Beginner',
    description:
      'Design type that grows with the viewport using clamp(), ratio maths and a small set of breakpoint-free rules.',
    meta: '4 Lessons · Beginner',
    lessons: lessons(
      'responsive-type',
      ['Fluid scale maths', 'clamp() in practice', 'Caps and floors', 'Testing across devices'],
      'reading',
      9,
    ),
  },
  {
    slug: 'design-critique',
    title: 'Running a Design Critique',
    tag: 'ui',
    duration: '40m',
    level: 'Intermediate',
    description:
      'Structure feedback so it is specific, kind and actionable — and leave every session with clear next steps.',
    meta: '4 Lessons · Intermediate',
    lessons: lessons(
      'design-critique',
      ['Setting the frame', 'Questions that unblock', 'Separating taste from evidence', 'Closing the loop'],
      'video',
      10,
    ),
  },
];

export function courseBySlug(slug: string | undefined): Course | undefined {
  if (!slug) return undefined;
  return COURSES.find((course) => course.slug === slug);
}

export function courseLabel(course: Course): string {
  return course.label ?? COURSE_LABELS[course.slug] ?? TAG_LABELS[course.tag];
}

export function lessonBySlug(course: Course, slug: string | undefined): LessonMeta | undefined {
  return course.lessons.find((lesson) => lesson.slug === slug);
}

export const CONTINUE_COURSE_SLUG = 'typography-hierarchy';
/** Lessons already completed when the app first loads (14 of 24). */
export const CONTINUE_DONE = 14;

/** Only the primary Figma course screen uses fixed Figma copy; other courses are document-driven. */
export function isFigmaCourse(slug: string | undefined): boolean {
  return slug === CONTINUE_COURSE_SLUG;
}

export type Achievement = {
  id: string;
  name: string;
  date: string;
  tone: 'orange' | 'cyan';
  icon: 'trend' | 'verified' | 'target' | 'fire';
  requirement?: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'streak-7', name: '7-Day Streak', date: 'Unlocked Oct 12', tone: 'orange', icon: 'trend' },
  { id: 'first-project', name: 'First Project', date: 'Unlocked Sep 28', tone: 'cyan', icon: 'verified' },
  { id: 'artisan-1', name: 'Code Artisan I', date: 'Unlocked Sep 21', tone: 'cyan', icon: 'verified' },
  { id: 'type-scholar', name: 'Type Scholar', date: 'Unlocked Sep 14', tone: 'orange', icon: 'trend' },
  { id: 'grid-master', name: 'Grid Master', date: 'Unlocked Sep 02', tone: 'cyan', icon: 'target' },
  { id: 'critique-ready', name: 'Critique Ready', date: 'Unlocked Aug 30', tone: 'orange', icon: 'fire' },
  { id: 'night-owl', name: 'Night Owl', date: 'Unlocked Aug 24', tone: 'cyan', icon: 'verified' },
  { id: 'speed-run', name: 'Speed Run', date: 'Unlocked Aug 19', tone: 'orange', icon: 'trend' },
];

export type LockedAchievement = {
  id: string;
  name: string;
  requirement: string;
  progress: number;
  target: number;
};

export const LOCKED_ACHIEVEMENTS: LockedAchievement[] = [
  { id: 'artisan-2', name: 'Code Artisan II', requirement: 'Finish 5 coding tasks', progress: 3, target: 5 },
  { id: 'streak-30', name: '30-Day Streak', requirement: 'Study 30 days in a row', progress: 14, target: 30 },
  { id: 'published', name: 'Published Portfolio', requirement: 'Publish a portfolio project', progress: 0, target: 1 },
  { id: 'track-finisher', name: 'Track Finisher', requirement: 'Complete the UI/UX track', progress: 14, target: 24 },
];

export type PortfolioProject = {
  id: string;
  title: string;
  summary: string;
  year: string;
  tags: string[];
  tone: 'cyan' | 'orange' | 'neutral';
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'type-system',
    title: 'Aster Type System',
    summary: 'A variable type scale and token pipeline used across three product surfaces.',
    year: '2026',
    tags: ['Type', 'Tokens'],
    tone: 'cyan',
  },
  {
    id: 'grid-canvas',
    title: 'Grid Canvas',
    summary: 'An interactive layout playground built on CSS subgrid and container queries.',
    year: '2026',
    tags: ['Layout', 'React'],
    tone: 'orange',
  },
  {
    id: 'icon-set',
    title: 'Meridian Icons',
    summary: 'A 64-piece icon set drawn on a 24px grid with a single stroke weight.',
    year: '2025',
    tags: ['Icons', 'SVG'],
    tone: 'neutral',
  },
];
