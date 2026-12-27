import { Input } from '../components/ui/input';
import { useMemo, useState } from 'react';
import type { FormEvent, ReactElement } from 'react';
import { Badge, Breadcrumbs, Button, Card } from '../components';
import DiscoverArt from '../components/DiscoverArt';
import { IconArrowRight, IconChevronDownSmall, IconSearch } from '../components/icons';
import { href, navigate, useRoute } from '../app/router';
import { SEARCH_RESULTS } from '../data/search';
import type { SearchResult } from '../data/search';

type Discipline = 'all' | 'ui' | 'graphic' | 'coding';
type Resource = 'all' | 'lesson' | 'project' | 'spec';
type Completion = 'all' | 'Completed' | 'In Progress' | 'Locked';
type Sort = 'relevance' | 'date';

const DISCIPLINES: { id: Discipline; label: string; count?: number }[] = [
  { id: 'all', label: 'All disciplines' },
  { id: 'ui', label: 'UI/UX Design', count: 5 },
  { id: 'graphic', label: 'Graphic Design', count: 5 },
  { id: 'coding', label: 'Coding & Frontend', count: 5 },
];

const RESOURCES: { id: Resource; label: string; count?: number; soon?: boolean }[] = [
  { id: 'all', label: 'All resources' },
  { id: 'lesson', label: 'Lesson Units', count: 8 },
  { id: 'project', label: 'Project Briefs', soon: true },
  { id: 'spec', label: 'Code/ Token Specs', soon: true },
];

const COMPLETIONS: { id: Completion; label: string; count?: number }[] = [
  { id: 'all', label: 'Any status' },
  { id: 'Completed', label: 'Completed', count: 6 },
  { id: 'In Progress', label: 'In Progress', count: 5 },
  { id: 'Locked', label: 'Locked', count: 3 },
];

function statusTone(status: SearchResult['status']) {
  if (status === 'Completed') return 'unlocked' as const;
  if (status === 'In Progress') return 'progress' as const;
  return 'neutral' as const;
}

export default function SearchResultsScreen(): ReactElement {
  const route = useRoute();
  const [query, setQuery] = useState(route.query.get('q') || 'Design Tokens');
  const [sort, setSort] = useState<Sort>('relevance');
  const [discipline, setDiscipline] = useState<Discipline>('all');
  const [resource, setResource] = useState<Resource>('all');
  const [completion, setCompletion] = useState<Completion>('all');

  const results = useMemo(() => {
    const filtered = SEARCH_RESULTS.filter((item) => {
      if (discipline !== 'all' && item.discipline !== discipline) return false;
      if (resource !== 'all' && item.type !== resource) return false;
      if (completion !== 'all') {
        const matches =
          completion === 'Locked' ? item.status === 'Queued' : item.status === completion;
        if (!matches) return false;
      }
      return true;
    });
    return sort === 'date' ? [...filtered].reverse() : filtered;
  }, [completion, discipline, resource, sort]);

  const reset = () => {
    setSort('relevance');
    setDiscipline('all');
    setResource('all');
    setCompletion('all');
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(href('/search/results', { q: query.trim() || 'Design Tokens' }));
  };

  return (
    <main className="tw-page sres-page">
      <div className="sres-page__crumbs">
        <Breadcrumbs
          items={[{ label: 'Search', to: '/search' }, { label: 'Results' }]}
        />
      </div>
      <h1 className="sr-only">Search results</h1>

      <div className="sres-layout">
        <aside className="sres-filters" aria-label="Search filters">
          <div className="sres-filters__head">
            <h2>
              <IconChevronDownSmall /> Filters
            </h2>
            <Button variant="ghost" type="button" className="sres-reset" onClick={reset}>
              Reset all
            </Button>
          </div>

          <fieldset className="sres-group">
            <legend>Sort by</legend>
            <label className="sres-option">
              <Input
                type="radio"
                name="sres-sort"
                checked={sort === 'relevance'}
                onChange={() => setSort('relevance')}
              />
              <span>Sort by relevance</span>
            </label>
            <label className="sres-option">
              <Input
                type="radio"
                name="sres-sort"
                checked={sort === 'date'}
                onChange={() => setSort('date')}
              />
              <span>Sort by date posted</span>
            </label>
          </fieldset>

          <fieldset className="sres-group">
            <legend>Discipline</legend>
            {DISCIPLINES.map((item) => (
              <label className="sres-option" key={item.id}>
                <Input
                  type="radio"
                  name="sres-discipline"
                  checked={discipline === item.id}
                  onChange={() => setDiscipline(item.id)}
                />
                <span>{item.label}</span>
                {item.count !== undefined ? <em>{item.count}</em> : null}
              </label>
            ))}
          </fieldset>

          <fieldset className="sres-group">
            <legend>Resource Type</legend>
            {RESOURCES.map((item) => (
              <label className={`sres-option${item.soon ? ' is-soon' : ''}`} key={item.id}>
                <Input
                  type="radio"
                  name="sres-resource"
                  checked={resource === item.id}
                  disabled={item.soon}
                  onChange={() => setResource(item.id)}
                />
                <span>{item.label}</span>
                {item.count !== undefined ? <em>{item.count}</em> : null}
                {item.soon ? <small>Coming soon</small> : null}
              </label>
            ))}
          </fieldset>

          <fieldset className="sres-group">
            <legend>Completion Status</legend>
            {COMPLETIONS.map((item) => (
              <label className="sres-option" key={item.id}>
                <Input
                  type="radio"
                  name="sres-completion"
                  checked={completion === item.id}
                  onChange={() => setCompletion(item.id)}
                />
                <span>{item.label}</span>
                {item.count !== undefined ? <em>{item.count}</em> : null}
              </label>
            ))}
          </fieldset>
        </aside>

        <div className="sres-main">
          <DiscoverArt className="sres-main__art" />

          <form className="sres-search" role="search" onSubmit={submit}>
            <IconSearch size={16} />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search query"
            />
          </form>

          <div className="sres-heading">
            <div>
              <h2>Results for “{query}”</h2>
              <p>{results.length} matches</p>
            </div>
            <label className="sres-sort-select">
              <span>Sort by:</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
                <option value="relevance">Relevance (Direct Token Match)</option>
                <option value="date">Date posted</option>
              </select>
            </label>
          </div>

          <div className="sres-grid">
            {results.map((item) => (
              <Card className="sres-card" key={item.id}>
                <div className="sres-card__head">
                  <span className="sres-card__eyebrow">{item.eyebrow}</span>
                  <Badge tone={statusTone(item.status)}>{item.status}</Badge>
                </div>
                <h3 className="sres-card__title">{item.title}</h3>
                <p className="sres-card__desc">{item.description}</p>
                <div className="sres-card__foot">
                  <span className="sres-card__meta">
                    <IconSearch size={16} /> {item.meta}
                  </span>
                  <Button
                    size="sm"
                    className="tw-btn--ghost"
                    iconRight={<IconArrowRight />}
                    onClick={() => navigate(`/lesson/${item.slug}`)}
                  >
                    {item.cta}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {results.length === 0 ? (
            <p className="sres-empty">No results match these filters. Reset all to see every match.</p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
