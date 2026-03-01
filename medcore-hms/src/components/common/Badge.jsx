import React from 'react';
import { STATUS_BADGE, SHIFT_BADGE } from '../../constants/departments';

/**
 * Badge — coloured pill label.
 *
 * Props:
 *  value     {string}  The text to display
 *  type      {string}  'status' | 'shift' | 'manual'
 *  className {string}  Override badge class (e.g. 'badge-teal')
 *  style     {object}  Extra inline styles
 */
export default function Badge({ value, type = 'status', className, style = {}, small = false }) {
  let cls = className;

  if (!cls) {
    if (type === 'shift') {
      cls = SHIFT_BADGE[value] || 'badge-gray';
    } else {
      cls = STATUS_BADGE[value] || 'badge-gray';
    }
  }

  return (
    <span
      className={`badge ${cls}`}
      style={{ fontSize: small ? 10 : 11, ...style }}
    >
      {value}
    </span>
  );
}
