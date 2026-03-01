import { useState, useMemo, useCallback } from 'react';

/**
 * usePagedData
 * Manages client-side search, filter, and pagination for any array.
 *
 * @param {Array}    data         - Full dataset
 * @param {Function} matchFn      - (item, search, extra) => bool
 * @param {number}   [pageSize=8] - Items per page
 */
export function usePagedData(data, matchFn, pageSize = 8) {
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('');
  const [page, setPage]         = useState(0);

  const resetPage = useCallback(() => setPage(0), []);

  const onSearch = useCallback((value) => {
    setSearch(value);
    setPage(0);
  }, []);

  const onFilter = useCallback((value) => {
    setFilter(value);
    setPage(0);
  }, []);

  const filtered = useMemo(
    () => data.filter((item) => matchFn(item, search.toLowerCase(), filter)),
    [data, search, filter, matchFn]
  );

  const totalPages = Math.ceil(filtered.length / pageSize);

  const paged = useMemo(
    () => filtered.slice(page * pageSize, (page + 1) * pageSize),
    [filtered, page, pageSize]
  );

  const safePage = Math.min(page, Math.max(0, totalPages - 1));

  return {
    search, filter, page: safePage, setPage,
    onSearch, onFilter, resetPage,
    filtered, paged, totalPages,
    total: filtered.length,
  };
}
