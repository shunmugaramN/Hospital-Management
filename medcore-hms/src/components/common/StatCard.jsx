import React from 'react';

/**
 * StatCard — dashboard KPI card.
 *
 * Props:
 *  label   {string}
 *  value   {string|number}
 *  icon    {string}   emoji
 *  change  {number}   percent change (positive = up, negative = down)
 *  accent  {string}   CSS color for top border
 *  onClick {Function}
 */
export default function StatCard({ label, value, icon, change, accent, onClick }) {
  return (
    <div
      className="stat-card"
      style={{ '--accent': accent, cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
    >
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">
        {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
      </div>
      <div className="stat-label">{label}</div>
      {change !== undefined && (
        <div className={`stat-change ${change >= 0 ? 'up' : 'down'}`}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change)}% from last month
        </div>
      )}
    </div>
  );
}
