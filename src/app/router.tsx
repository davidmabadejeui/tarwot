import { useCallback, useEffect, useState } from 'react';

export type Route = {
  /** Normalised path, e.g. "/lesson/typography-hierarchy-4". */
  path: string;
  /** Path split into segments, e.g. ["lesson", "typography-hierarchy-4"]. */
  segments: string[];
  query: URLSearchParams;
};

const HOME: Route = { path: '/', segments: [], query: new URLSearchParams() };

export function readRoute(): Route {
  if (typeof window === 'undefined') return HOME;

  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return HOME;

  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const normalised = path.length > 1 ? path.replace(/\/+$/, '') : path;

  return {
    path: normalised,
    segments: normalised.split('/').filter(Boolean),
    query: new URLSearchParams(queryPart),
  };
}

/** Navigate to an internal route. Accepts "/explore" or "#/explore". */
export function navigate(to: string, options: { replace?: boolean } = {}): void {
  const target = to.startsWith('#') ? to.slice(1) : to;
  const hash = `#${target.startsWith('/') ? target : `/${target}`}`;

  if (window.location.hash === hash) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }

  if (options.replace) {
    window.history.replaceState(null, '', hash);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }

  window.location.hash = hash;
}

/** Build a route with a query string: href('/explore', { q: 'grid' }) */
export function href(path: string, query?: Record<string, string | number | undefined>): string {
  if (!query) return `#${path}`;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') params.set(key, String(value));
  }
  const suffix = params.toString();
  return `#${path}${suffix ? `?${suffix}` : ''}`;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onChange);
    window.addEventListener('popstate', onChange);
    return () => {
      window.removeEventListener('hashchange', onChange);
      window.removeEventListener('popstate', onChange);
    };
  }, []);

  return route;
}

/** Scrolls to the top whenever `key` changes (used on route changes). */
export function useScrollTop(key: string, enabled = true): void {
  useEffect(() => {
    if (!enabled) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [key, enabled]);
}

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  children: React.ReactNode;
};

/** Internal anchor that keeps real href semantics (middle-click, copy link). */
export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      navigate(to);
    },
    [onClick, to],
  );

  return (
    <a href={`#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
