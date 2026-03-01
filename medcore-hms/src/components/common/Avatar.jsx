import React from 'react';
import { getAvatarColor, getInitials } from '../../utils/formatters';

/**
 * Avatar — coloured initial circle/square for any person record.
 *
 * Props:
 *  first    {string}  First name
 *  last     {string}  Last name
 *  size     {number}  px size (default 36)
 *  radius   {number}  border-radius px (default 50% = circle)
 *  style    {object}  extra inline styles
 */
export default function Avatar({ first = '', last = '', size = 36, radius = 50, style = {} }) {
  const isPercent = radius === 50;

  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        borderRadius: isPercent ? '50%' : radius,
        background: `linear-gradient(135deg, ${getAvatarColor(first)}, ${getAvatarColor(last)})`,
        color: 'var(--navy)',
        fontSize: size * 0.37,
        fontWeight: 700,
        flexShrink: 0,
        ...style,
      }}
    >
      {getInitials(first, last)}
    </div>
  );
}
