/**
 * Lightweight className utility
 * Merges class names, filtering falsy values
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

/**
 * Format date string
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Truncate text
 */
export function truncate(str, length = 100) {
  if (!str || str.length <= length) return str
  return str.slice(0, length).trimEnd() + '…'
}
