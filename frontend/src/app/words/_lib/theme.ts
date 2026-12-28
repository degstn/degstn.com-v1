// The page's palette, and the machinery that moves it.
//
// /words paints everything from four CSS variables on .words-root. A "zone"
// (a stretch of an entry) can ask for a different palette and say how strongly,
// 0 to 1, it wants it right now. The strength comes from the scroll position,
// so the page fades between palettes as you scroll instead of snapping.

import { luminance, mixColor } from './color'
import { clamp01, smoothstep } from './scroll'

export type Palette = {
  bg: string
  fg: string
  accent: string
  line: string
}

// The site's two everyday palettes (mirrors words.css).
export const SITE_LIGHT: Palette = { bg: '#e2deda', fg: '#4b5563', accent: '#ba160c', line: '#9ca3af' }
export const SITE_DARK: Palette = { bg: '#111111', fg: '#f9fafb', accent: '#ff4f00', line: '#4b5563' }

// /photography: same black as the page itself, its slightly softer white.
export const PHOTO_DARK: Palette = { bg: '#111111', fg: '#f5f5f5', accent: '#ff4f00', line: '#4b5563' }

// Blend two palettes. The background eases the whole way; text and accents
// cross over quickly around the middle, because halfway between a light page
// and a dark one no text color is readable and the kindest thing is to get
// through it fast.
export function mixPalette(from: Palette, to: Palette, t: number): Palette {
  const x = clamp01(t)
  if (x === 0) return from
  if (x === 1) return to
  const bgT = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
  const fgT = smoothstep(0.42, 0.58, x)
  return {
    bg: mixColor(from.bg, to.bg, bgT),
    fg: mixColor(from.fg, to.fg, fgT),
    accent: mixColor(from.accent, to.accent, fgT),
    line: mixColor(from.line, to.line, fgT),
  }
}

type Zone = { strength: number; palette: Palette }

const zones = new Map<symbol, Zone>()
let base: Palette | null = null
let engaged = false
// What was last written to the page, so an unchanged frame costs nothing.
let applied = ''
const originalThemeColor = new WeakMap<Element, string>()

const rootEl = () => document.querySelector<HTMLElement>('.words-root')

function readBase(root: HTMLElement): Palette {
  const cs = window.getComputedStyle(root)
  const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback
  return {
    bg: v('--w-base-bg', SITE_LIGHT.bg),
    fg: v('--w-base-fg', SITE_LIGHT.fg),
    accent: v('--w-base-accent', SITE_LIGHT.accent),
    line: v('--w-base-line', SITE_LIGHT.line),
  }
}

// The palette the page would have with no zone involved (follows the
// reader's light/dark setting).
export function basePalette(): Palette {
  const root = rootEl()
  if (!root) return SITE_LIGHT
  if (!base) base = readBase(root)
  return base
}

// Call when the reader's light/dark setting flips.
export function invalidateBasePalette() {
  base = null
  apply()
}

function clear(root: HTMLElement | null) {
  if (!engaged) return
  engaged = false
  applied = ''
  if (root) {
    for (const name of ['--w-bg', '--w-fg', '--w-accent', '--w-line', '--w-p']) root.style.removeProperty(name)
  }
  const html = document.documentElement
  html.style.backgroundColor = ''
  html.style.colorScheme = ''
  document.body.style.backgroundColor = ''
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    const original = originalThemeColor.get(meta)
    if (original !== undefined) meta.setAttribute('content', original)
  })
}

function apply() {
  const root = rootEl()
  const zone = Array.from(zones.values()).reduce<Zone | null>(
    (top, z) => (!top || z.strength > top.strength ? z : top),
    null,
  )
  if (!root || !zone || zone.strength <= 0) {
    clear(root)
    return
  }

  const palette = mixPalette(basePalette(), zone.palette, zone.strength)
  const signature = `${palette.bg}|${palette.fg}|${palette.accent}|${palette.line}|${zone.strength.toFixed(3)}`
  if (signature === applied) return
  applied = signature
  engaged = true
  root.style.setProperty('--w-bg', palette.bg)
  root.style.setProperty('--w-fg', palette.fg)
  root.style.setProperty('--w-accent', palette.accent)
  root.style.setProperty('--w-line', palette.line)
  root.style.setProperty('--w-p', zone.strength.toFixed(3))

  // The canvas behind the page (overscroll, iOS toolbars) and the browser's
  // own chrome follow along, the same way /photography pins them to black.
  const html = document.documentElement
  html.style.backgroundColor = palette.bg
  html.style.colorScheme = luminance(palette.bg) < 0.35 ? 'dark' : 'light'
  document.body.style.backgroundColor = palette.bg
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    if (!originalThemeColor.has(meta)) originalThemeColor.set(meta, meta.getAttribute('content') ?? '')
    meta.setAttribute('content', palette.bg)
  })
}

// A zone reports where it stands; the strongest one on the page wins.
export function reportZone(id: symbol, strength: number, palette: Palette) {
  zones.set(id, { strength: clamp01(strength), palette })
  apply()
}

export function removeZone(id: symbol) {
  zones.delete(id)
  apply()
}
