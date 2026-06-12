import {
  isToday,
  isYesterday,
  differenceInDays,
  format,
  parseISO,
} from 'date-fns';

/**
 * Safely convert any date-like value to a Date object.
 */
const toDate = (value) => {
  if (value instanceof Date) return value;
  if (typeof value === 'string') return parseISO(value);
  return new Date(value);
};

/**
 * 'Today', 'Yesterday', '3 days ago', or 'Jun 5, 2024'
 */
export const formatRelative = (date) => {
  const d = toDate(date);
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  const days = differenceInDays(new Date(), d);
  if (days <= 7) return `${days} days ago`;
  return format(d, 'MMM d, yyyy');
};

/**
 * 'Jun 5'
 */
export const formatShort = (date) => format(toDate(date), 'MMM d');

/**
 * 'June 5, 2024'
 */
export const formatFull = (date) => format(toDate(date), 'MMMM d, yyyy');
