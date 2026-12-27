import { Button } from '../components';
import { useState } from 'react';
import type { FormEvent, ReactElement } from 'react';
import { Breadcrumbs, Card } from '../components';
import DiscoverArt from '../components/DiscoverArt';
import { IconSearch } from '../components/icons';
import { href, navigate, useRoute } from '../app/router';
import { RECENT_SEARCHES } from '../data/search';

export default function SearchScreen(): ReactElement {
  const route = useRoute();
  const [query, setQuery] = useState(route.query.get('q') ?? '');
  const [recent, setRecent] = useState<string[]>(RECENT_SEARCHES);

  const runSearch = (value: string) => {
    const needle = value.trim();
    if (!needle) return;
    navigate(href('/search/results', { q: needle }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSearch(query);
  };

  return (
    <main className="tw-page sr-page">
      <div className="sr-page__crumbs">
        <Breadcrumbs items={[{ label: 'Search' }]} />
      </div>
      <h1 className="sr-only">Search</h1>

      <div className="sr-layout">
        <DiscoverArt className="sr-layout__art" />

        <Card className="sr-panel">
          <form className="sr-search" role="search" onSubmit={submit}>
            <IconSearch size={16} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skills, lessons, projects, or tags..."
              aria-label="Search skills, lessons, projects, or tags"
            />
          </form>

          <section className="sr-section">
            <h2 className="sr-section__title">Empty Search / Quick Tips</h2>
            <p className="sr-tip">
              Use <code>#</code> to search specifically by technical topic (e.g.,{' '}
              <code className="sr-chip">#typescript</code>).
            </p>
            <p className="sr-tip">
              Prefix with <code className="sr-chip">lesson:</code> or{' '}
              <code className="sr-chip">project:</code> to filter content types.
            </p>
          </section>

          <section className="sr-section sr-section--recent">
            <div className="sr-section__head">
              <h2 className="sr-section__title">Recent Searches</h2>
              <Button variant="ghost" className="sr-clear" onClick={() => setRecent([])}>
                Clear all
              </Button>
            </div>

            {recent.length ? (
              <ul className="sr-recent">
                {recent.map((item) => (
                  <li className="sr-recent__item" key={item}>
                    <button type="button" className="sr-recent__search" onClick={() => runSearch(item)}>
                      <IconSearch size={16} />
                      <span>{item}</span>
                    </button>
                    <button
                      type="button"
                      className="sr-recent__remove"
                      aria-label={`Remove ${item} from recent searches`}
                      onClick={() => setRecent((current) => current.filter((entry) => entry !== item))}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="sr-empty">No recent searches yet.</p>
            )}
          </section>
        </Card>
      </div>
    </main>
  );
}
