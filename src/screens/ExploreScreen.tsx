import { useEffect, useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import { Breadcrumbs, Button, Card, EmptyState, ProgressBar, SearchField } from '../components';
import { IconBook, IconClock, IconGrid, IconPeople } from '../components/icons';
import { useActiveCourse, useCourseProgress, useTotals } from '../app/progress';
import { navigate, useRoute } from '../app/router';
import { CONTINUE_COURSE_SLUG, tagLabel } from '../data/catalog';
import { findCourse, isImportedCourse } from '../data/courseImport';

type Filter = 'all' | 'design' | 'tech' | 'marketing' | 'video';

type Track = {
  id: string;
  category: string;
  track: string;
  description: string;
  meta: string;
  filter: Filter;
  href: string;
};

const TRACKS: Track[] = [
  {
    id: 'product-bundle',
    category: 'Curated Career Path',
    track: 'Full Product Designer Bundle: UI/UX + Graphic Design + Coding',
    description: 'Accelerate your market readiness with the end-to-end design engineering curriculum.',
    meta: '3 Certifications • 42h Total',
    filter: 'design',
    href: '/course/typography-hierarchy',
  },
  {
    id: 'visual-identity',
    category: 'Graphic Design',
    track: 'VISUAL IDENTITY TRACK',
    description:
      'Learn to master viral marketing techniques, craft compelling brand stories, and effectively track ad performance in real-time.',
    meta: '32 Lessons • 16 Hours • 30% Complete',
    filter: 'design',
    href: '/course/design-tokens',
  },
  {
    id: 'full-stack',
    category: 'Coding',
    track: 'FULL-STACK ESSENTIALS',
    description:
      'Learn to master viral distribution techniques, craft compelling brand stories, and implement real-time ad attribution strategies.',
    meta: '32 Lessons • 16 Hours • 30% Complete',
    filter: 'tech',
    href: '/course/css-grids',
  },
  {
    id: 'growth-analytics',
    category: 'Social Media Marketing',
    track: 'GROWTH & ANALYTICS',
    description:
      'Master algorithmic viral distribution, brand storytelling, and real-time ad attribution campaigns.',
    meta: '32 Lessons • 16 Hours • 30% Complete',
    filter: 'marketing',
    href: '/course/react-patterns',
  },
  {
    id: 'post-production',
    category: 'Video Editing',
    track: 'POST-PRODUCTION SUITE',
    description:
      'Learn to master viral distribution techniques, craft compelling brand stories, and implement real-time ad attribution strategies.',
    meta: '32 Lessons • 16 Hours • 30% Complete',
    filter: 'video',
    href: '/course/motion-systems',
  },
  {
    id: 'cinematography',
    category: 'Videography',
    track: 'CINEMATOGRAPHY & LIGHTING',
    description:
      'Master algorithmic viral distribution, brand storytelling, and real-time ad attribution campaigns.',
    meta: '32 Lessons • 16 Hours • 30% Complete',
    filter: 'video',
    href: '/course/color-systems',
  },
];

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: 'all', label: 'All', count: 6 },
  { id: 'design', label: 'Design', count: 2 },
  { id: 'tech', label: 'Tech', count: 1 },
  { id: 'marketing', label: 'Marketing', count: 1 },
  { id: 'video', label: 'Video', count: 2 },
];

export default function ExploreScreen(): ReactElement {
  const route = useRoute();
  const initialQuery = route.query.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>('all');
  const activeCourse = useActiveCourse();
  const continueCourse = activeCourse ?? findCourse(CONTINUE_COURSE_SLUG)!;
  const continueProgress = useCourseProgress(continueCourse.slug);
  const totals = useTotals();
  const hasProgress = totals.lessons > 0;
  const isImported = isImportedCourse(continueCourse);
  const continuePercent = Math.round(continueProgress.percent);
  const continueTag = continueCourse.label ?? tagLabel(continueCourse.tag);
  const nextTitle = continueCourse.lessons.find((lesson) => lesson.slug === continueProgress.nextLesson)?.title ?? continueCourse.lessons[0].title;

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return TRACKS.filter((track) => {
      if (filter !== 'all' && track.filter !== filter) return false;
      if (!needle) return true;
      return [track.category, track.track, track.description, track.meta]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [filter, query]);

  const continueVisible = useMemo(() => {
    if (filter !== 'all' && filter !== 'design') return false;
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return ['ui/ux design', 'product design track', 'design system architecture', 'continue learning']
      .join(' ')
      .includes(needle);
  }, [filter, query]);

  return (
    <main className="tw-page explore-page">
      <div className="explore-head">
        <div className="explore-head__intro">
          <Breadcrumbs items={[{ label: 'Explore' }]} />
          <h1 className="tw-page__title">Explore Skills</h1>
          <p className="tw-page__sub">Choose a skill to start learning and build your verified portfolio.</p>
        </div>
        <SearchField
          className="explore-search"
          placeholder="Search skills, lessons, projects, or tags..."
          aria-label="Search skills, lessons, projects, or tags"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            const trimmed = query.trim();
            navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore', { replace: true });
          }}
        />
      </div>

      <div className="explore-filters" aria-label="Explore filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={['explore-filter', filter === item.id ? 'is-active' : ''].filter(Boolean).join(' ')}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            <span>{item.label}</span>
            <span className="explore-filter__count">{item.count}</span>
          </button>
        ))}
      </div>

      {!continueVisible && results.length === 0 ? (
        <EmptyState
          icon={<IconGrid />}
          title="No tracks match that search"
          body="Try a broader term or clear the filters to see all tracks."
          action={<Button onClick={() => { setQuery(''); setFilter('all'); navigate('/explore', { replace: true }); }}>Clear filters</Button>}
        />
      ) : (
        <div className={['explore-layout', !continueVisible ? 'is-single' : ''].filter(Boolean).join(' ')}>
          {continueVisible ? (
            <section className="explore-continue" aria-labelledby="explore-continue-title">
              <h2 id="explore-continue-title" className="explore-section-title">Continue Learning</h2>
              <Card className="explore-continue-card">
                <div className="explore-continue-card__top">
                  <div className="explore-continue-card__badge">
                    <span className="explore-continue-card__badge-icon" aria-hidden="true">
                      <IconBook />
                    </span>
                    <span>
                      <span className="explore-continue-card__badge-label">{isImported ? continueTag : 'UI/UX Design'}</span>
                      <span className="explore-continue-card__badge-track">{isImported ? `${continueTag.toUpperCase()} TRACK` : 'PRODUCT DESIGN TRACK'}</span>
                    </span>
                  </div>
                  {!hasProgress ? <span className="explore-continue-card__status">Not started</span> : null}
                </div>

                <p className="explore-continue-card__desc">
                  {isImported
                    ? continueCourse.description
                    : 'Learn to harness viral distribution techniques, craft compelling brand stories, and manage real-time ad attribution in this UI/UX design course.'}
                </p>

                <div className="explore-continue-card__meta">
                  <span><IconBook /> {isImported ? continueCourse.lessons.length : 32} Lessons</span>
                  <span className="explore-continue-card__dot" aria-hidden="true">•</span>
                  <span><IconClock /> {isImported ? continueCourse.duration : '16 Hours'}</span>
                  {hasProgress ? (
                    <>
                      <span className="explore-continue-card__dot" aria-hidden="true">•</span>
                      <span><IconPeople /> {continuePercent}% Complete</span>
                    </>
                  ) : null}
                </div>

                {hasProgress ? (
                  <>
                    <p className="explore-continue-card__current">{isImported ? `Current: ${nextTitle}` : 'Current: Design System Architecture'}</p>
                    <div className="explore-continue-card__progress">
                      <ProgressBar percent={continuePercent} label="Course progress" />
                      <span>{continuePercent}%</span>
                    </div>
                  </>
                ) : null}

                <div className="explore-continue-card__actions">
                  <Button
                    size="sm"
                    onClick={() => navigate(hasProgress
                      ? (continueProgress.nextLesson
                        ? `/lesson/${continueProgress.nextLesson}`
                        : `/course/${continueCourse.slug}`)
                      : `/course/${CONTINUE_COURSE_SLUG}`)}
                  >
                    {hasProgress ? 'Continue' : 'Start'}
                  </Button>
                </div>
              </Card>
            </section>
          ) : null}

          <section className="explore-recommended" aria-labelledby="explore-recommended-title">
            <h2 id="explore-recommended-title" className="explore-section-title">Recommended Tracks</h2>
            <div className="explore-track-grid">
              {results.map((track) => (
                <Card key={track.id} className="explore-track-card">
                  <div className="explore-track-card__top">
                    <p className="explore-track-card__category">{track.category}</p>
                    {track.id !== 'product-bundle' ? <span className="explore-track-card__status">Not started</span> : <span aria-hidden="true" />}
                  </div>
                  <p className="explore-track-card__track">{track.track}</p>
                  <p className="explore-track-card__desc">{track.description}</p>
                  <p className="explore-track-card__meta">{track.meta}</p>
                  <div className="explore-track-card__foot">
                    <Button size="sm" className="tw-btn--ghost" onClick={() => navigate(track.href)}>Explore Track</Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
