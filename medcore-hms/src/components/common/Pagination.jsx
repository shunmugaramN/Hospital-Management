import React from 'react';

/**
 * Pagination — page number controls.
 *
 * Props:
 *  page       {number}   0-based current page
 *  totalPages {number}
 *  onChange   {Function} called with new 0-based page index
 */
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // Show at most 7 page buttons
  const start = Math.max(0, page - 3);
  const end   = Math.min(totalPages, start + 7);
  const pages = Array.from({ length: end - start }, (_, i) => start + i);

  return (
    <div className="pagination">
      <button
        className="page-btn"
        onClick={() => onChange(page - 1)}
        disabled={page === 0}
        aria-label="Previous page"
      >
        ‹
      </button>

      {start > 0 && (
        <>
          <button className="page-btn" onClick={() => onChange(0)}>1</button>
          {start > 1 && <span style={{ color: 'var(--gray-400)' }}>…</span>}
        </>
      )}

      {pages.map((p) => (
        <button
          key={p}
          className={`page-btn ${p === page ? 'active' : ''}`}
          onClick={() => onChange(p)}
        >
          {p + 1}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span style={{ color: 'var(--gray-400)' }}>…</span>}
          <button className="page-btn" onClick={() => onChange(totalPages - 1)}>
            {totalPages}
          </button>
        </>
      )}

      <button
        className="page-btn"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages - 1}
        aria-label="Next page"
      >
        ›
      </button>
    </div>
  );
}
