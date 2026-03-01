import { useState, useCallback } from 'react';

/**
 * useCrudData
 * Manages Create / Update / Soft-delete state for a local array.
 *
 * @param {Array} initialData
 */
export function useCrudData(initialData = []) {
  const [data, setData] = useState(initialData);

  const create = useCallback((item) => {
    setData((prev) => [item, ...prev]);
  }, []);

  const update = useCallback((item) => {
    setData((prev) => prev.map((x) => (x.id === item.id ? item : x)));
  }, []);

  const deactivate = useCallback((id) => {
    setData((prev) => prev.map((x) => (x.id === id ? { ...x, active: false } : x)));
  }, []);

  const restore = useCallback((id) => {
    setData((prev) => prev.map((x) => (x.id === id ? { ...x, active: true } : x)));
  }, []);

  const patchField = useCallback((id, fields) => {
    setData((prev) =>
      prev.map((x) => (x.id === id ? { ...x, ...fields } : x))
    );
  }, []);

  return { data, create, update, deactivate, restore, patchField };
}
