import { useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import { Breadcrumbs, Button, Card, Page, ProgressBar, SearchField } from '../components';
import { IconBook, IconCheck, IconClock } from '../components/icons';
import { useCompleted, useCourseProgress } from '../app/progress';
import { href, navigate } from '../app/router';
import { CONTINUE_COURSE_SLUG, COURSES, courseBySlug, tagLabel } from '../data/catalog';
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
    lesson: 'Lesson 4.1: Font Pairing Principles',
    when: 'Added Yesterday, 16:42',
    text: 'Update default gray from #6B7280 to #4B5563 for accessibility compliance.',
    courseSlug: 'typography-hierarchy',
    lessonSlug: 'typography-hierarchy-1',
  },
];

function matchesFilter(course: Course, filter: Filter): boolean {
  if (filter === 'all') return true;
  if (filter === 'design') return course.tag === 'ui' || course.tag === 'graphic';
  return course.tag === 'coding';
}

export default function LibraryScreen(): ReactElement {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const completed = useCompleted();

  const featured = courseBySlug(CONTINUE_COURSE_SLUG) ?? COURSES[0];
  const featuredProgress = useCourseProgress(featured.slug);
  const nextFeatured = featured.lessons[featuredProgress.done] ?? featured.lessons[0];

  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NOTES.filter((note) => {
      const course = courseBySlug(note.courseSlug);
      if (course && !matchesFilter(course, filter)) return false;
      if (!q) return true;
      return note.lesson.toLowerCase().includes(q) || note.text.toLowerCase().includes(q);
    });
  }, [filter, query]);

  const moduleLessons = featured.lessons.slice(0, 4);
  const moduleDone = moduleLessons.filter((lesson) => completed.includes(`${featured.slug}/${lesson.slug}`)).length;

  return (
    <Page
      className="library-page"
      eyebrow={<Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Library' }]} />}
      title="Library"
      subtitle="Choose a skill to start learning and build your verified portfolio."
      actions={
        <SearchField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search skills, lessons, projects, or tags..."
          aria-label="Search library"
        />
      }
    >
      <div className="lib-filters" aria-label="Library filters">
        {([
          { id: 'all', label: 'All' },
          { id: 'design', label: 'Design' },
          { id: 'tech', label: 'Tech' },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            className={['lib-filter', filter === item.id ? 'is-active' : ''].filter(Boolean).join(' ')}
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="lib-layout">
        <div className="lib-left">
          <Card className="lib-continue">
            <div className="lib-continue__head">
              <p className="lib-continue__eyebrow">Continue Learning</p>
            </div>
            <div className="lib-continue__card">
              <div className="lib-continue__top">
                <p className="lib-continue__track">UI/UX Design</p>
                <p className="lib-continue__sub">PRODUCT DESIGN TRACK</p>
              </div>
              <p className="lib-continue__desc">
                Learn to harness viral distribution techniques, craft compelling brand stories, and manage real-time ad attribution in this UI/UX design course.
              </p>
              <div className="lib-continue__meta">
                <span><IconBook /> 32 Lessons</span>
                <span><IconClock /> 16 Hours</span>
                <span className="lib-continue__pct">@ 60% Complete</span>
              </div>
              <p className="lib-continue__current">Current: Design System Architecture</p>
              <div className="lib-continue__progress">
                <ProgressBar percent={60} label="Course progress" />
                <span className="lib-continue__progress-value">60%</span>
              </div>
              <div className="lib-continue__actions">
                <Button size="sm" onClick={() => navigate(`/lesson/${nextFeatured.slug}`)}>Continue</Button>
              </div>
            </div>
          </Card>

          <Card className="lib-notes">
            <div className="lib-notes__head">
              <div>
                <p className="lib-notes__title">Lesson Notes</p>
              </div>
              <div className="lib-notes__controls">
                <span className="lib-notes__count">14 Notes</span>
              </div>
            </div>
            <div className="lib-notes__toolbar">
              <button type="button" className="lib-notes__select">All Modules</button>
              <button type="button" className="lib-notes__select">Sort by Date</button>
            </div>
            <div className="lib-notes__list">
              {visibleNotes.map((note) => (
                <article key={note.id} className="lib-note">
                  <div className="lib-note__head">
                    <div>
                      <a className="lib-note__lesson" href={href(`/lesson/${note.lessonSlug}`)} onClick={(e) => { e.preventDefault(); navigate(`/lesson/${note.lessonSlug}`); }}>{note.lesson}</a>
                      <p className="lib-note__when">@ {note.when}</p>
                    </div>
                    <button type="button" className="lib-note__more" aria-label="More options">···</button>
                  </div>
                  <div className="lib-note__body">
                    <p className="lib-note__label">Personal Note</p>
                    <p className="lib-note__text">{note.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </Card>
        </div>

        <Card className="lib-module">
          <div className="lib-module__intro">
            <p className="lib-module__eyebrow">TARWOT Learning</p>
            <h2 className="lib-module__title">Module 04: Typography</h2>
            <p className="lib-module__sub">Available Offline • UI/UX Track Module 04</p>
            <p className="lib-module__name">Typography Hierarchy &amp; Readability</p>
            <p className="lib-module__level">Level 2: Intermediate <span>4 Lessons</span></p>
            <div className="lib-module__progress-row">
              <ProgressBar percent={50} label="Module progress" />
            </div>
            <p className="lib-module__progress-label">Progress: 2 of 4 lessons complete (50%)</p>
          </div>

          <div className="lib-module__roadmap">
            <div className="lib-module__roadmap-head">
              <h3>Curriculum Roadmap</h3>
              <span className="lib-module__estimate">Estimated: 1h 40m</span>
            </div>

            <div className="lib-roadmap">
              {moduleLessons.map((lesson, index) => {
                const done = completed.includes(`${featured.slug}/${lesson.slug}`);
                const current = !done && index === moduleDone;
                const status = done ? 'completed' : current ? 'in-progress' : 'queued';
                return (
                  <div key={lesson.slug} className={['lib-road-item', `is-${status}`].join(' ')}>
                    <div className="lib-road-item__marker" aria-hidden="true">
                      {done ? <IconCheck /> : <span className="lib-road-item__dot" />}
                    </div>
                    <div className="lib-road-item__body">
                      <div className="lib-road-item__top">
                        <p className="lib-road-item__label">Lesson 4.{index + 1}</p>
                        <div className="lib-road-item__right">
                          {done ? <span className="lib-road-item__status is-completed">Completed</span> : null}
                          {current ? <span className="lib-road-item__status is-current">In Progress</span> : null}
                          {!done && !current ? <span className="lib-road-item__status is-queued">Queued</span> : null}
                          <span className="lib-road-item__time">{done ? (index === 0 ? '25 mins' : '30 mins') : current ? '45 mins' : '35 mins'}</span>
                        </div>
                      </div>
                      <a className="lib-road-item__title" href={href(`/lesson/${lesson.slug}`)} onClick={(e) => { e.preventDefault(); navigate(`/lesson/${lesson.slug}`); }}>
                        {index === 0 ? 'Font Pairing Principles' : index === 1 ? 'Vertical Rhythm & Leading' : index === 2 ? 'Micro-copy & Text Scale Ratios' : 'Responsive Display Typography'}
                      </a>
                      <p className="lib-road-item__meta">
                        {done ? `Score: ${index === 0 ? '98%' : '92%'}` : current ? 'Interactive playground: Adjust contrast & optical scales' : 'Upcoming'}
                      </p>
                      {current ? (
                        <div className="lib-road-item__actions">
                          <Button size="sm" onClick={() => navigate(`/lesson/${lesson.slug}`)}>Resume Lesson</Button>
                        </div>
                      ) : null}
                      {done ? (
                        <button type="button" className="lib-road-item__review" onClick={() => navigate(`/lesson/${lesson.slug}`)}>Review</button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </Page>
  );
}



