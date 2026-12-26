import { useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import { Breadcrumbs, Button, Card, EmptyState, Page, ProgressBar, SearchField } from '../components';
import { IconBook, IconCheck, IconClock } from '../components/icons';
import { useCompleted, useCourseProgress } from '../app/progress';
import { useCourses } from '../app/courses';
import { href, navigate } from '../app/router';
import { CONTINUE_COURSE_SLUG } from '../data/catalog';
import { findCourse } from '../data/courseImport';
import type { Course } from '../data/catalog';

type Filter = 'all' | 'design' | 'tech';

const NOTES = [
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
    lesson: 'Intro to React Hooks',
    when: 'Yesterday',
    text: 'Use useEffect cleanup for subscriptions to avoid memory leaks.',
    courseSlug: 'typography-hierarchy',
    lessonSlug: 'typography-hierarchy-2',
  },
];

function tagKind(label: string | undefined): 'design' | 'tech' {
  return label === 'UI/UX' || label === 'Graphic' ? 'design' : 'tech';
}

function countByTag(completed: string[], course: Course | undefined, kind: Filter): number {
  if (!course) return 0;
  if (kind === 'all') return completed.filter((id) => id.startsWith(`${course.slug}-`)).length;
  return tagKind(course.label) === kind ? completed.filter((id) => id.startsWith(`${course.slug}-`)).length : 0;
}

export default function LibraryScreen(): ReactElement {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const courses = useCourses();
  const continueCourse = useCourseProgress(CONTINUE_COURSE_SLUG);
  const completed = useCompleted();

  const notes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NOTES;
    return NOTES.filter((note) => (note.lesson + ' ' + note.text).toLowerCase().includes(q));
  }, [query]);

  const counts = {
    all: completed.filter((id) => courses.some((course) => id.startsWith(`${course.slug}-`))).length,
    design: courses
      .filter((course) => tagKind(course.label) === 'design')
      .reduce((sum, course) => sum + countByTag(completed, course, 'design'), 0),
    tech: courses
      .filter((course) => tagKind(course.label) === 'tech')
      .reduce((sum, course) => sum + countByTag(completed, course, 'tech'), 0),
  };

  const visibleCourses = filter === 'all' ? courses : courses.filter((course) => tagKind(course.label) === filter);
  const continueRef = findCourse(CONTINUE_COURSE_SLUG);

  return (
    <Page
      eyebrow={<Breadcrumbs items={[{ label: 'My Library' }]} />}
      title="My Library"
      subtitle="Your study notes and lesson history — all in one place."
      actions={
        <div className="lib-actions">
          <Button onClick={() => navigate('/explore')}>
            Browse courses
          </Button>
        </div>
      }
    >
      {continueRef && continueCourse.percent > 0 && continueCourse.percent < 100 ? (
        <Card className="lib-continue">
          <div className="lib-continue__eyebrow">Continue where you left off</div>
          <div className="lib-continue__body">
            <div className="lib-continue__main">
              <div className="lib-continue__title">{continueRef.title}</div>
              <div className="lib-continue__meta">
                <span className="lib-continue__meta-item"><IconClock />{continueCourse.done} of {continueCourse.total} lessons</span>
                <span className="lib-continue__meta-item"><IconBook />{continueRef.level}</span>
              </div>
              <div className="lib-continue__progress">
                <ProgressBar percent={continueCourse.percent} />
                <span className="lib-continue__percent">{Math.round(continueCourse.percent)}%</span>
              </div>
            </div>
            <Button
              onClick={() => {
                const next = continueRef.lessons[continueCourse.done] ?? continueRef.lessons[0];
                if (next) navigate(`/lesson/${next.slug}`);
              }}
            >
              Continue learning
            </Button>
          </div>
        </Card>
      ) : null}

      <div className="lib-summary">
        <Card className="lib-summary__card">
          <div className="lib-summary__icon"><IconBook /></div>
          <div>
            <div className="lib-summary__value">{counts.all}</div>
            <div className="lib-summary__label">Lessons completed</div>
          </div>
        </Card>
        <Card className="lib-summary__card">
          <div className="lib-summary__icon lib-summary__icon--green"><IconCheck /></div>
          <div>
            <div className="lib-summary__value">{courses.filter((course) => {
              const progress = completed.filter((id) => id.startsWith(`${course.slug}-`)).length;
              return progress > 0 && progress >= course.lessons.length;
            }).length}</div>
            <div className="lib-summary__label">Courses completed</div>
          </div>
        </Card>
        <Card className="lib-summary__card">
          <div className="lib-summary__icon lib-summary__icon--warm"><IconClock /></div>
          <div>
            <div className="lib-summary__value">{courses.length}</div>
            <div className="lib-summary__label">Courses in your library</div>
          </div>
        </Card>
      </div>

      <div className="lib-section">
        <div className="lib-section__head">
          <div>
            <h2 className="tw-page__title" style={{ fontSize: 28, lineHeight: '36px' }}>My courses</h2>
            <p className="tw-page__subtitle" style={{ marginTop: 4 }}>Pick up where you left off.</p>
          </div>
          <div className="lib-filters" aria-label="Course filters">
            {([
              { id: 'all', label: `All (${courses.length})` },
              { id: 'design', label: `Design (${courses.filter((c) => tagKind(c.label) === 'design').length})` },
              { id: 'tech', label: `Tech (${courses.filter((c) => tagKind(c.label) === 'tech').length})` },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                className={['lib-filter', filter === item.id ? 'is-active' : ''].filter(Boolean).join(' ')}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {visibleCourses.length === 0 ? (
          <EmptyState
            icon={<IconBook />}
            title="No courses in this filter"
            body="Try another filter, or browse the catalog to add a course to your learning path."
            action={<Button onClick={() => navigate('/explore')}>Browse courses</Button>}
          />
        ) : (
          <div className="lib-course-grid">
            {visibleCourses.map((course) => {
              const done = completed.filter((id) => id.startsWith(`${course.slug}-`)).length;
              const percent = course.lessons.length === 0 ? 0 : (done / course.lessons.length) * 100;
              return (
                <a key={course.slug} className="lib-course-card" href={href(`/courses/${course.slug}`)} onClick={(e) => { e.preventDefault(); navigate(`/courses/${course.slug}`); }}>
                  <div className="lib-course-card__top">
                    <span className="tw-course-card__tag">{course.label ?? course.tag}</span>
                    <span className="lib-course-card__level">{course.level}</span>
                  </div>
                  <div className="lib-course-card__title">{course.title}</div>
                  <p className="lib-course-card__desc">{course.description}</p>
                  <div className="lib-course-card__progress">
                    <ProgressBar percent={percent} />
                    <div className="lib-course-card__progress-meta">
                      <span>{done}/{course.lessons.length} lessons</span>
                      <span>{Math.round(percent)}%</span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>

      <div className="lib-section">
        <div className="lib-section__head">
          <div>
            <h2 className="tw-page__title" style={{ fontSize: 28, lineHeight: '36px' }}>Study notes</h2>
            <p className="tw-page__subtitle" style={{ marginTop: 4 }}>Notes you saved while learning.</p>
          </div>
          <SearchField className="lib-notes__search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notes" aria-label="Search notes" />
        </div>

        {notes.length === 0 ? (
          <EmptyState
            icon={<IconBook />}
            title="No notes found"
            body={query ? 'Try a different search term.' : 'Notes you add during lessons will appear here.'}
            action={query ? <Button onClick={() => setQuery('')}>Clear search</Button> : undefined}
          />
        ) : (
          <div className="lib-notes">
            {notes.map((note) => (
              <Card key={note.id} className="lib-note">
                <div className="lib-note__head">
                  <div>
                    <div className="lib-note__lesson">{note.lesson}</div>
                    <div className="lib-note__when">{note.when}</div>
                  </div>
                  <Button size="sm" onClick={() => navigate(`/lesson/${note.lessonSlug}`)}>Open lesson</Button>
                </div>
                <p className="lib-note__text">{note.text}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Page>
  );
}