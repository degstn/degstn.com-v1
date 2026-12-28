const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
]

// "2024-12-27" -> "december 27, 2024". Parsed by hand so the day never shifts
// with the reader's (or the build server's) time zone.
export function formatDay(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

// "2024-12-27" -> "dec 2024"
export function formatMonth(iso: string): string {
  const [y, m] = iso.split('-').map(Number)
  return `${MONTHS[m - 1].slice(0, 3)} ${y}`
}

export function yearOf(iso: string): string {
  return iso.slice(0, 4)
}
