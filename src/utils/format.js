/**
 * Format an ISO date string to YYYY-MM-DD
 * @param {string} dateString - ISO date string
 * @returns {string} formatted date or 'Invalid date'
 */
export function formatDate(dateString) {
  if (!dateString) return 'Invalid date'
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return 'Invalid date'
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Truncate a string to maxLength and append '...' if it exceeds
 * @param {string} str - the string to truncate
 * @param {number} maxLength - maximum length before truncation
 * @returns {string} truncated string
 */
export function truncate(str, maxLength) {
  if (!str) return ''
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + '...'
}
