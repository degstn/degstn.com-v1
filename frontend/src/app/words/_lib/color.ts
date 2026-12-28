export type RGB = [number, number, number]

const cache = new Map<string, RGB>()

// "#e2deda", "#fff" or "rgb(226, 222, 218)" -> [226, 222, 218]
export function parseColor(input: string): RGB {
  const key = input.trim().toLowerCase()
  const hit = cache.get(key)
  if (hit) return hit
  let out: RGB = [0, 0, 0]
  if (key.startsWith('#')) {
    const h = key.length === 4 ? key.replace(/[0-9a-f]/g, (c) => c + c) : key
    out = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
  } else {
    const m = key.match(/[\d.]+/g)
    if (m && m.length >= 3) out = [Number(m[0]), Number(m[1]), Number(m[2])]
  }
  cache.set(key, out)
  return out
}

export function mixColor(from: string, to: string, t: number): string {
  if (t <= 0) return from
  if (t >= 1) return to
  const a = parseColor(from)
  const b = parseColor(to)
  const ch = (i: number) => Math.round(a[i] + (b[i] - a[i]) * t)
  return `rgb(${ch(0)}, ${ch(1)}, ${ch(2)})`
}

// Perceived lightness, 0 (black) to 1 (white). Good enough to decide whether
// a background wants light or dark text and scrollbars.
export function luminance(color: string): number {
  const [r, g, b] = parseColor(color).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
