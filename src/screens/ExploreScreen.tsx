import { useEffect, useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import {
  Badge,
  Button,
  Breadcrumbs,
  CourseCard,
  EmptyState,
  Page,
  SearchField,
  Tabs,
} from '../components';
import { IconBook, IconGrid } from '../components/icons';
import { useCompleted } from '../app/progress';
import { navigate, useRoute } from '../app/router';
import { COURSES, tagLabel } from '../data/catalog';
import type { CourseTag } from '../data/catalog';

type Filter = 'all' | CourseTag;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ui', label: 'UI/UX Design' },
  { id: 'coding', label: 'Coding' },
  { id: 'graphic', label: 'Graphic Design' },
];

export default function ExploreScreen(): ReactElement {
  const route = useRoute();
  const initialQuery = route.query.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>('all');
  const completed = useCompleted();

  // Keep the field in sync when the URL query changes (e.g. the dashboard search).
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (filter !== 'all' && course.tag !== filter) return false;
      if (!needle) return true;
      const haystack = [
        course.title,
        course.description,
        course.level,
        tagLabel(course.tag),
        ...course.lessons.map((lesson) => lesson.title),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [filter, query]);

  const clear = () => {
    setQuery('');
    setFilter('all');
  };

  return (
    <Page
      eyebrow={<Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Explore' }]} />}
      title="Explore"
      subtitle="Every course in the TARWOT curriculum — filter by discipline or search for a specific skill."
      actions={<Badge tone="neutral">{results.length} of {COURSES.length} courses</Badge>}
    >
      <div className="catalog-toolbar">
        <SearchField
          placeholder="Search courses, lessons, or skills..."
          aria-label="Search the catalog"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            const trimmed = query.trim();
            navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore', { replace: true });
          }}
        />
        <Tabs
          items={FILTERS}
          value={filter}
          onChange={(value) => setFilter(value as Filter)}
          ariaLabel="Filter by discipline"
        />
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<IconGrid />}
          title="No courses match that search"
          body="Try a broader term, or clear the filters to see the full catalog."
          action={<Button onClick={clear}>Clear filters</Button>}
        />
      ) : (
        <div className="catalog-grid">
          {results.map((course) => {
            const done = course.lessons.filter((lesson) =>
              completed.includes(`${course.slug}/${lesson.slug}`),
            ).length;
            const percent = course.lessons.length ? (done / course.lessons.length) * 100 : 0;

            return (
              <CourseCard
                key={course.slug}
                tag={course.tag}
                tagLabel={tagLabel(course.tag)}
                duration={course.duration}
                title={course.title}
                description={course.description}
                meta={`${course.lessons.length} Lessons · ${course.level}`}
                progress={done > 0 ? percent : undefined}
                cta={done > 0 ? 'Continue' : 'Start'}
                href={`#/course/${course.slug}`}
                onOpen={() => navigate(`/course/${course.slug}`)}
              />
            );
          })}
        </div>
      )}

      <div className="catalog-note">
        <span className="catalog-note__icon">
          <IconBook />
        </span>
        <p>
          Courses unlock in order as you finish the previous track. New cohorts are added every
          second Monday — complete a course to raise your level.
        </p>
      </div>
    </Page>
  );
}
