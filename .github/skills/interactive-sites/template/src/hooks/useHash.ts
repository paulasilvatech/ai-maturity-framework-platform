import { useState, useEffect, useCallback } from 'react';

/**
 * Hash-based routing hook. Reads/writes `window.location.hash`.
 * No external router dependency — works in single HTML file.
 *
 * URL pattern: `#/page-id` (e.g. `#/agents`, `#/architecture`)
 * Default: `'landing'` when hash is empty.
 */
export function useHash(defaultPage = 'landing') {
  const getPage = useCallback(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return hash || defaultPage;
  }, [defaultPage]);

  const [page, setPageState] = useState(getPage);

  useEffect(() => {
    const onHashChange = () => setPageState(getPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [getPage]);

  const setPage = useCallback((id: string) => {
    window.location.hash = `#/${id}`;
  }, []);

  return { page, setPage };
}
