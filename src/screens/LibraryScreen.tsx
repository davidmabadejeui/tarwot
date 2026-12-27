import { useEffect, useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import { ArrowRight, BookOpen, Check, CircleAlert, Clock3, MoreHorizontal, Pencil, Play, Search } from 'lucide-react';
import { Breadcrumbs, Button, Card, EmptyState, Page, ProgressBar } from '../components';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useCompleted, useCourseProgress } from '../app/progress';
import { useCourses } from '../app/courses';
import { showToast } from '../app/toast';
import { href, navigate } from '../app/router';
import { CONTINUE_COURSE_SLUG, COURSES } from '../data/catalog';
import { findCourse } from '../data/courseImport';

type Filter = 'all' | 'design' | 'tech';
type Note = {
  id: string;
  lesson: string;
  when: string;
  text: string;
  courseSlug: string;
  lessonSlug: string;
};

const NOTES_KEY = 'tarwot.lessonNotes.v1';

const DEFAULT_NOTES: Note[] = [
  {
    id: 'n1',
    lesson: 'Lesson 4.3: Micro-copy & Text Scale Ratios',
    when: 'Added 2 hours ago',
    text: 'Check handoff tokens in Figma with Alex before sprint handoff.',
    courseSlug: 'typography-hierarchy',
    lessonSlug: 'typography-hierarchy-3',
  },
  {
    id: 'n2',
    lesson: 'Lesson 4.1: Font Pairing Principles',
    when: 'Added Yesterday, 16:42',
    text: 'Update default gray from #6B7280 to #4B5563 for accessibility compliance.',
    courseSlug: 'typography-hierarchy',
    lessonSlug: 'typography-hierarchy-1',
  },
];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Design' },
  { id: 'tech', label: 'Tech' },
];

const ROADMAP_TITLES = [
  'Font Pairing Principles',
  'Vertical Rhythm & Leading',
  'Micro-copy & Text Scale Ratios',
  'Responsive Display Typography',
];

function loadNotes(): Note[] {
  if (typeof window === 'undefined') return DEFAULT_NOTES;
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return DEFAULT_NOTES;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return DEFAULT_NOTES;
    return parsed.filter(
      (n): n is Note =>
        !!n && typeof n === 'object' && typeof (n as Note).id === 'string' && typeof (n as Note).text === 'string',
    );
  } catch {
    return DEFAULT_NOTES;
  }
}

function saveNotes(notes: Note[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function matchesFilter(courseSlug: string, filter: Filter): boolean {
  const course = findCourse(courseSlug);
  if (!course) return filter === 'all';
  if (filter === 'design') return course.tag === 'ui' || course.tag === 'graphic';
  if (filter === 'tech') return course.tag === 'coding';
  return true;
}

export default function LibraryScreen(): ReactElement {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [mode, setMode] = useState<'view' | 'edit'>('view');
  const [draft, setDraft] = useState('');
  const completed = useCompleted();
  useCourses();

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const featured = findCourse(CONTINUE_COURSE_SLUG) ?? COURSES[0];
  const featuredProgress = useCourseProgress(featured.slug);
  const nextFeatured = featured.lessons[featuredProgress.done] ?? featured.lessons[0];

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      if (!matchesFilter(note.courseSlug, filter)) return false;
      if (!q) return true;
      return note.lesson.toLowerCase().includes(q) || note.text.toLowerCase().includes(q);
    });
  }, [filter, query, notes]);

  const moduleLessons = featured.lessons.slice(0, 4);
  const moduleDone = moduleLessons.filter((lesson) => completed.includes(`${featured.slug}/${lesson.slug}`)).length;
  const activeNote = notes.find((note) => note.id === activeNoteId) ?? null;

  function openNote(note: Note, nextMode: 'view' | 'edit'): void {
    setActiveNoteId(note.id);
    setDraft(note.text);
    setMode(nextMode);
  }

  function closeNote(): void {
    setActiveNoteId(null);
    setMode('view');
    setDraft('');
  }

  function saveNote(): void {
    if (!activeNote) return;
    if (!draft.trim()) {
      showToast('Write something before saving your note.', 'error');
      return;
    }
    setNotes((prev) =>
      prev.map((note) =>
        note.id === activeNote.id ? { ...note, text: draft.trim(), when: 'Edited just now' } : note,
      ),
    );
    setMode('view');
    showToast('Lesson note saved.');
  }

  function deleteNote(id: string): void {
    setNotes((prev) => prev.filter((note) => note.id !== id));
    if (activeNoteId === id) closeNote();
    showToast('Lesson note deleted.', 'info');
  }

  return (
    <Page
      className="library-page"
      eyebrow={<Breadcrumbs items={[{ label: 'Library' }]} />}
      title="Library"
      subtitle="Choose a skill to start learning and build your verified portfolio."
      actions={
        <div className="lib-actions">
          <div className="lib-search">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              className="pl-8"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills, lessons, projects, or tags..."
              aria-label="Search library"
            />
          </div>
        </div>
      }
    >
      <div className="lib-filters" aria-label="Library filters">
        {FILTERS.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant={filter === item.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <div className="lib-layout">
        <div className="lib-col lib-col--left">
          <div className="lib-col__scroll">
            <div className="lib-left">
              <Card className="lib-continue">
                <div className="lib-continue__head">
                  <p className="lib-continue__eyebrow text-xs font-semibold uppercase tracking-wider text-muted-foreground">Continue Learning</p>
                </div>
                <div className="lib-continue__card">
                  <div className="lib-continue__top">
                    <p className="lib-continue__track text-sm font-semibold text-primary">UI/UX Design</p>
                    <p className="lib-continue__sub text-[11px] font-medium tracking-wide text-muted-foreground">PRODUCT DESIGN TRACK</p>
                  </div>
                  <p className="lib-continue__desc text-sm text-muted-foreground">
                    Learn to harness viral distribution techniques, craft compelling brand stories, and manage real-time ad attribution in this UI/UX design course.
                  </p>
                  <div className="lib-continue__meta text-xs text-muted-foreground">
                    <span><BookOpen className="size-3.5" aria-hidden="true" />32 Lessons</span>
                    <span><Clock3 className="size-3.5" aria-hidden="true" />16 Hours</span>
                    <Badge variant="secondary" className="lib-continue__pct">@ 60% Complete</Badge>
                  </div>
                  <p className="lib-continue__current text-sm font-medium">Current: Design System Architecture</p>
                  <div className="lib-continue__progress">
                    <ProgressBar percent={60} label="Course progress" />
                    <span className="lib-continue__progress-value text-xs font-medium tabular-nums">60%</span>
                  </div>
                  <div className="lib-continue__actions">
                    <Button size="sm" icon={<Play className="size-4" aria-hidden="true" />} onClick={() => navigate(`/lesson/${nextFeatured.slug}`)}>Continue</Button>
                  </div>
                </div>
              </Card>

              <Card className="lib-notes">
                <div className="lib-notes__head">
                  <p className="lib-notes__title text-base font-semibold">Lesson Notes</p>
                  <Badge variant="secondary" className="lib-notes__count">{notes.length} Notes</Badge>
                </div>
                <div className="lib-notes__toolbar">
                  <Button variant="outline" size="sm" className="lib-notes__select">All Modules</Button>
                  <Button variant="outline" size="sm" className="lib-notes__select">Sort by Date</Button>
                </div>

                {query.trim() && visibleNotes.length === 0 ? (
                  <Alert variant="destructive" className="lib-notes__alert mt-4">
                    <CircleAlert className="size-4" aria-hidden="true" />
                    <AlertTitle>No notes match this view</AlertTitle>
                    <AlertDescription>
                      No notes match "{query.trim()}". Try a different search or switch back to all courses.
                    </AlertDescription>
                  </Alert>
                ) : null}

                {visibleNotes.length === 0 && !query.trim() ? (
                  <EmptyState
                    className="lib-notes__empty"
                    icon={<BookOpen className="size-6" aria-hidden="true" />}
                    title="No notes yet"
                    body="Notes you save while learning will appear here."
                  />
                ) : null}

                <div className="lib-notes__list">
                  {visibleNotes.map((note) => (
                    <article key={note.id} className="lib-note">
                      <div className="lib-note__head">
                        <div className="space-y-1">
                          <a
                            className="lib-note__lesson text-sm font-medium hover:text-primary hover:underline"
                            href={href(`/lesson/${note.lessonSlug}`)}
                            onClick={(event) => {
                              event.preventDefault();
                              openNote(note, 'view');
                            }}
                          >
                            {note.lesson}
                          </a>
                          <p className="lib-note__when text-xs text-muted-foreground">@ {note.when}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="lib-note__more"
                          aria-label={`Manage note: ${note.lesson}`}
                          onClick={() => openNote(note, 'view')}
                        >
                          <MoreHorizontal className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                      <div className="lib-note__body">
                        <p className="lib-note__label text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Personal Note</p>
                        <p className="lib-note__text text-sm">{note.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>

        <div className="lib-col lib-col--right">
          <div className="lib-col__scroll">
            <Card className="lib-module">
              <div className="lib-module__intro">
                <p className="lib-module__eyebrow text-xs font-semibold uppercase tracking-wider text-muted-foreground">TARWOT Learning</p>
                <h2 className="lib-module__title text-xl font-semibold tracking-tight">Module 04: Typography</h2>
                <p className="lib-module__sub text-xs text-muted-foreground">Available Offline - UI/UX Track Module 04</p>
                <p className="lib-module__name text-base font-semibold">Typography Hierarchy &amp; Readability</p>
                <p className="lib-module__level text-sm text-muted-foreground">Level 2: Intermediate <span>4 Lessons</span></p>
                <div className="lib-module__progress-row">
                  <ProgressBar percent={50} label="Module progress" />
                </div>
                <p className="lib-module__progress-label text-xs text-muted-foreground">Progress: 2 of 4 lessons complete (50%)</p>
              </div>

              <div className="lib-module__roadmap">
                <div className="lib-module__roadmap-head">
                  <h3 className="text-base font-semibold">Curriculum Roadmap</h3>
                  <span className="lib-module__estimate text-xs text-muted-foreground">Estimated: 1h 40m</span>
                </div>

                <div className="lib-roadmap">
                  {moduleLessons.map((lesson, index) => {
                    const done = completed.includes(`${featured.slug}/${lesson.slug}`);
                    const current = !done && index === moduleDone;
                    const status = done ? 'completed' : current ? 'in-progress' : 'queued';
                    return (
                      <div key={lesson.slug} className={['lib-road-item', `is-${status}`].join(' ')}>
                        <div className="lib-road-item__marker" aria-hidden="true">
                          {done ? (
                            <span className="lib-road-item__check flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                              <Check className="size-3.5" />
                            </span>
                          ) : (
                            <span
                              className={`lib-road-item__dot block size-6 rounded-full border ${
                                current ? 'border-primary bg-primary/10' : 'border-border bg-muted'
                              }`}
                            />
                          )}
                        </div>
                        <div className="lib-road-item__body">
                          <div className="lib-road-item__top">
                            <p className="lib-road-item__label text-xs font-medium text-muted-foreground">Lesson 4.{index + 1}</p>
                            <div className="lib-road-item__right">
                              <Badge
                                variant={done ? 'default' : current ? 'secondary' : 'outline'}
                                className={['lib-road-item__status', done ? 'is-completed' : current ? 'is-current' : 'is-queued'].join(' ')}
                              >
                                {done ? 'Completed' : current ? 'In Progress' : 'Queued'}
                              </Badge>
                              <span className="lib-road-item__time text-xs text-muted-foreground">
                                {done ? (index === 0 ? '25 mins' : '30 mins') : current ? '45 mins' : '35 mins'}
                              </span>
                            </div>
                          </div>
                          <a
                            className="lib-road-item__title text-sm font-medium hover:text-primary hover:underline"
                            href={href(`/lesson/${lesson.slug}`)}
                            onClick={(event) => {
                              event.preventDefault();
                              navigate(`/lesson/${lesson.slug}`);
                            }}
                          >
                            {ROADMAP_TITLES[index]}
                          </a>
                          <p className="lib-road-item__meta text-xs text-muted-foreground">
                            {done
                              ? `Score: ${index === 0 ? '98%' : '92%'}`
                              : current
                                ? 'Interactive playground: Adjust contrast & optical scales'
                                : 'Upcoming'}
                          </p>
                          {current ? (
                            <div className="lib-road-item__actions">
                              <Button size="sm" icon={<Play className="size-4" aria-hidden="true" />} onClick={() => navigate(`/lesson/${lesson.slug}`)}>Resume Lesson</Button>
                            </div>
                          ) : null}
                          {done ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="lib-road-item__review"
                              onClick={() => navigate(`/lesson/${lesson.slug}`)}
                            >
                              Review
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {activeNote ? (
        <div
          className="lib-note-modal__backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'edit' ? 'Edit lesson note' : 'Lesson note'}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeNote();
          }}
        >
          <div className="lib-note-modal">
            <div className="lib-note-modal__head">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lesson note</p>
                <h2 className="lib-note-modal__title text-xl font-semibold tracking-tight">{activeNote.lesson}</h2>
                <p className="lib-note-modal__meta text-xs text-muted-foreground">@ {activeNote.when}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={closeNote}>Close</Button>
            </div>

            {mode === 'edit' ? (
              <div>
                <label className="lib-note-modal__label text-sm font-medium" htmlFor="note-edit">Personal Note</label>
                <Textarea
                  id="note-edit"
                  className="lib-note-modal__textarea text-sm"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Write something..."
                />
              </div>
            ) : (
              <div className="lib-note__body">
                <p className="lib-note__label text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Personal Note</p>
                <p className="lib-note-modal__body text-sm">{activeNote.text}</p>
              </div>
            )}

            <div className="lib-note-modal__footer">
              <Button variant="destructive" size="sm" onClick={() => deleteNote(activeNote.id)}>Delete note</Button>
              <div className="lib-note-modal__footer-right">
                {mode === 'edit' ? (
                  <>
                    <Button variant="ghost" size="sm" onClick={() => { setMode('view'); setDraft(activeNote.text); }}>Cancel</Button>
                    <Button size="sm" icon={<Pencil className="size-4" aria-hidden="true" />} onClick={saveNote}>Save note</Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" size="sm" icon={<ArrowRight className="size-4" aria-hidden="true" />} onClick={() => navigate(`/lesson/${activeNote.lessonSlug}`)}>Open lesson</Button>
                    <Button size="sm" icon={<Pencil className="size-4" aria-hidden="true" />} onClick={() => { setMode('edit'); setDraft(activeNote.text); }}>Edit note</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </Page>
  );
}

