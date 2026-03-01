import React from 'react';

/**
 * DataHeader — title bar above data tables.
 *
 * Props:
 *  title        {string}
 *  subtitle     {string}
 *  search       {string}
 *  onSearch     {Function}
 *  searchPlaceholder {string}
 *  filterValue  {string}
 *  onFilter     {Function}
 *  filterOptions {Array<{value,label}>}
 *  filterLabel  {string}
 *  actions      {ReactNode}  buttons on the right
 */
export default function DataHeader({
  title,
  subtitle,
  search = '',
  onSearch,
  searchPlaceholder = 'Search...',
  filterValue = '',
  onFilter,
  filterOptions = [],
  filterLabel = 'All',
  actions,
}) {
  return (
    <div className="data-header">
      <div>
        <div className="data-header-title">{title}</div>
        {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      </div>

      <div className="data-header-actions">
        {onSearch && (
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label="Search"
            />
          </div>
        )}

        {onFilter && filterOptions.length > 0 && (
          <select
            className="filter-select"
            value={filterValue}
            onChange={(e) => onFilter(e.target.value)}
          >
            <option value="">{filterLabel}</option>
            {filterOptions.map((opt) => (
              <option key={opt.value ?? opt} value={opt.value ?? opt}>
                {opt.label ?? opt}
              </option>
            ))}
          </select>
        )}

        {actions}
      </div>
    </div>
  );
}
