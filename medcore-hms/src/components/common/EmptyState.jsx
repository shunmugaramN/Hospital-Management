import React from 'react';

/**
 * EmptyState — shown when a table/list has no results.
 *
 * Props:
 *  icon    {string} emoji
 *  title   {string}
 *  desc    {string}
 *  action  {ReactNode} optional button
 */
export default function EmptyState({ icon = '📭', title = 'No records found', desc, action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <div className="empty-title">{title}</div>
      {desc && <div className="empty-desc">{desc}</div>}
      {action && <div style={{ marginTop: 20 }}>{action}</div>}
    </div>
  );
}
