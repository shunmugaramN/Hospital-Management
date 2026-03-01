// ─── Shared Formatting Utilities ─────────────────────────────────────────────

const AVATAR_COLORS = [
  '#00B8A9', '#FF6B7A', '#FFB347', '#9B72CF',
  '#48BB78', '#63B3ED', '#F687B3', '#76E4F7',
];

/** Returns a deterministic color for a given name string */
export const getAvatarColor = (name = '') =>
  AVATAR_COLORS[(name.charCodeAt(0) || 0) % AVATAR_COLORS.length];

/** Returns "FL" initials from first/last name */
export const getInitials = (first = '?', last = '?') =>
  `${first[0]}${last[0]}`.toUpperCase();

/** Format ISO date → "15 Mar 2025" */
export const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
      })
    : '—';

/** Format ISO datetime → "15 Mar 2025, 10:00 AM" */
export const formatDateTime = (d) =>
  d
    ? new Date(d).toLocaleString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      })
    : '—';

/** Format blood group enum → human label ("A_POSITIVE" → "A+") */
export const formatBloodGroup = (bg = '') =>
  bg.replace('_POSITIVE', '+').replace('_NEGATIVE', '-');

/** Format currency with ₹ symbol */
export const formatCurrency = (amount) =>
  amount != null ? `₹${Number(amount).toLocaleString('en-IN')}` : '—';

/** Generate a random hospital ID */
export const generateId = (prefix, counter) => {
  const yy = new Date().getFullYear().toString().slice(-2);
  return `${prefix}-${yy}-${counter}`;
};
