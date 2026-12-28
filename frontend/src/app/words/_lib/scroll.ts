// One scroll/resize listener for the whole page. Everything that follows the
// scroll position (the rail's "you are here", theme zones, the globe) shares
// it and is called at most once per frame.

type Listener = () => void

const listeners = new Set<Listener>()
let frame = 0

function flush() {
  frame = 0
  listeners.forEach((fn) => fn())
}

function schedule() {
  if (!frame) frame = window.requestAnimationFrame(flush)
}

export function onScrollFrame(fn: Listener): () => void {
  if (listeners.size === 0) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  }
  listeners.add(fn)
  schedule()
  return () => {
    listeners.delete(fn)
    if (listeners.size === 0) {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }
    }
  }
}

export const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n)

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// Eases in and out, so a scrubbed value spends less time in its murky middle.
export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

export const smoothstep = (lo: number, hi: number, t: number) => {
  const x = clamp01((t - lo) / (hi - lo))
  return x * x * (3 - 2 * x)
}

// How much a theme zone still holds the page as its end scrolls away:
// 1 while its bottom edge is low in the window, easing to 0 as that edge
// climbs from 65% to 15% of the window height.
//
// A page can end before that climb does. Rather than stop halfway between two
// palettes, the fade is retimed to finish exactly at the end of the page, or
// skipped (the zone's palette holds to the end) when there is too little page
// left for a fade to read as one.
export function zoneExit(bottom: number, viewportHeight: number): number {
  const scrollLeft = document.documentElement.scrollHeight - viewportHeight - window.scrollY
  // Where the zone's bottom edge will sit once the page can scroll no further.
  const bottomAtEnd = bottom - scrollLeft
  if (bottomAtEnd > viewportHeight * 0.45) return 1
  const from = viewportHeight * 0.65
  const to = Math.max(viewportHeight * 0.15, bottomAtEnd)
  return clamp01((bottom - to) / (from - to))
}

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
