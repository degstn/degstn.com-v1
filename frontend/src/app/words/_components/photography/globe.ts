// A small canvas stand-in for the /photography globe: same dot lattice, same
// pins, none of three.js. It can show the globe at any point between its
// first draft (gray dots on the site's putty background, two orange debug
// pins) and what shipped (orange dots on black, a labelled pin per place).

import areas from '@/app/photography/areas.json'
import { mixColor } from '../../_lib/color'
import { LAND_COLS, LAND_ROWS, LAND_STEP, landDots, type LandDot } from './land'

export type GlobeView = {
  // The longitude and latitude facing the viewer, in degrees.
  lng: number
  lat: number
  // 0 = first draft, 1 = shipped.
  develop: number
  // Overall opacity.
  alpha: number
  // Index of the pin under the pointer, or -1.
  hover: number
  // Overrides the dot color (e.g. the brighter orange the globe had at first).
  dotColor?: string
  // Leave the pins out, for when the globe is only a backdrop.
  plain?: boolean
}

type Pin = { name: string; lat: number; lng: number }

const DEG = Math.PI / 180
const TAU = Math.PI * 2

// The real page's pins. Reading the same file means a new place shows up
// here the day it shows up there.
const PINS: Pin[] = (areas as { name: string; lat?: number; lng?: number }[])
  .filter((a): a is Pin => typeof a.lat === 'number' && typeof a.lng === 'number')
  .map((a) => ({ name: a.name, lat: a.lat, lng: a.lng }))

// The first draft only had these two, hard-coded, as fat orange points.
const DEBUG_PINS: Pin[] = [
  { name: 'NYC', lat: 40.7128, lng: -74.006 },
  { name: 'LA', lat: 34.0522, lng: -118.2437 },
]

const DRAFT_DOT = '#4b5563'
// Today's dot color: the site's orange, darkened so white labels stay readable.
const SHIPPED_DOT = '#c23c00'
const PIN_WHITE = '#f9fafb'
const ORANGE = '#ff4f00'

export const PIN_COUNT = PINS.length

export class GlobeRenderer {
  private ctx: CanvasRenderingContext2D
  private dots: LandDot[] = []
  private sinLat = new Float32Array(LAND_ROWS)
  private cosLat = new Float32Array(LAND_ROWS)
  private sinLng = new Float32Array(LAND_COLS)
  private cosLng = new Float32Array(LAND_COLS)
  private size = 0
  private dpr = 1
  private font = 'monospace'
  // Where each pin landed on screen in the last draw, for hit-testing.
  private pinSpots: { x: number; y: number; shown: boolean }[] = []

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!
    this.dots = landDots()
    for (let r = 0; r < LAND_ROWS; r++) {
      const lat = (-90 + LAND_STEP * (r + 0.5)) * DEG
      this.sinLat[r] = Math.sin(lat)
      this.cosLat[r] = Math.cos(lat)
    }
  }

  // Match the canvas's pixel buffer to its size on the page.
  resize() {
    const box = this.canvas.getBoundingClientRect()
    const size = Math.round(Math.min(box.width, box.height))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (size === this.size && dpr === this.dpr) return
    this.size = size
    this.dpr = dpr
    this.canvas.width = Math.round(size * dpr)
    this.canvas.height = Math.round(size * dpr)
    this.font = window.getComputedStyle(this.canvas).fontFamily || 'monospace'
  }

  private project(lat: number, lng: number, view: GlobeView, sinTilt: number, cosTilt: number) {
    const phi = lat * DEG
    const lambda = (lng - view.lng) * DEG
    const x = Math.cos(phi) * Math.sin(lambda)
    const y0 = Math.sin(phi)
    const z0 = Math.cos(phi) * Math.cos(lambda)
    return { x, y: y0 * cosTilt - z0 * sinTilt, z: y0 * sinTilt + z0 * cosTilt }
  }

  draw(view: GlobeView) {
    const { ctx, size, dpr } = this
    if (!size) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, size, size)
    this.pinSpots = []
    if (view.alpha <= 0.002) return

    const develop = Math.min(1, Math.max(0, view.develop))
    const R = size * 0.46
    const cx = size / 2
    const cy = size / 2
    const sinTilt = Math.sin(view.lat * DEG)
    const cosTilt = Math.cos(view.lat * DEG)

    for (let c = 0; c < LAND_COLS; c++) {
      const lambda = (-180 + LAND_STEP * (c + 0.5) - view.lng) * DEG
      this.sinLng[c] = Math.sin(lambda)
      this.cosLng[c] = Math.cos(lambda)
    }

    // On a very small canvas, draw every other dot (a 3 degree lattice) a
    // little larger: same texture, a quarter of the work.
    const thin = R < 120 ? 2 : 1
    const dotRadius = R * 0.0074 * (thin === 2 ? 1.7 : 1)
    const front = new Path2D()
    const back = new Path2D()
    for (let i = 0; i < this.dots.length; i++) {
      const { row, col } = this.dots[i]
      if (thin === 2 && (row % 2 || col % 2)) continue
      const x = this.cosLat[row] * this.sinLng[col]
      const y0 = this.sinLat[row]
      const z0 = this.cosLat[row] * this.cosLng[col]
      const y = y0 * cosTilt - z0 * sinTilt
      const z = y0 * sinTilt + z0 * cosTilt
      const sx = cx + R * x
      const sy = cy - R * y
      // Dots shrink toward the edge, the way the real ones foreshorten.
      const r = dotRadius * (0.5 + 0.5 * Math.abs(z))
      const path = z >= 0 ? front : back
      path.moveTo(sx + r, sy)
      path.arc(sx, sy, r, 0, TAU)
    }

    const dotColor = view.dotColor ?? mixColor(DRAFT_DOT, SHIPPED_DOT, develop)

    // The globe is see-through: the far side shows, fainter.
    ctx.globalAlpha = view.alpha * 0.28
    ctx.fillStyle = dotColor
    ctx.fill(back)

    // Graticule: only the shipped version had one.
    if (develop > 0.02) {
      ctx.globalAlpha = view.alpha * develop * 0.11
      ctx.strokeStyle = PIN_WHITE
      ctx.lineWidth = 0.75
      ctx.beginPath()
      for (let lng = -180; lng < 180; lng += 10) {
        for (let lat = -90; lat <= 90; lat += 6) {
          const p = this.project(lat, lng, view, sinTilt, cosTilt)
          if (lat === -90) ctx.moveTo(cx + R * p.x, cy - R * p.y)
          else ctx.lineTo(cx + R * p.x, cy - R * p.y)
        }
      }
      for (let lat = -80; lat <= 80; lat += 10) {
        for (let lng = -180; lng <= 180; lng += 6) {
          const p = this.project(lat, lng, view, sinTilt, cosTilt)
          if (lng === -180) ctx.moveTo(cx + R * p.x, cy - R * p.y)
          else ctx.lineTo(cx + R * p.x, cy - R * p.y)
        }
      }
      ctx.stroke()
    }

    ctx.globalAlpha = view.alpha
    ctx.fillStyle = dotColor
    ctx.fill(front)
    if (view.plain) {
      ctx.globalAlpha = 1
      return
    }

    // First-draft pins: fat orange points, fading out as it develops.
    if (develop < 0.98) {
      ctx.globalAlpha = view.alpha * (1 - develop)
      ctx.fillStyle = ORANGE
      DEBUG_PINS.forEach((pin) => {
        const p = this.project(pin.lat, pin.lng, view, sinTilt, cosTilt)
        if (p.z <= 0) return
        ctx.beginPath()
        ctx.arc(cx + R * p.x, cy - R * p.y, R * 0.034 * (0.5 + 0.5 * p.z), 0, TAU)
        ctx.fill()
      })
    }

    // Shipped pins: a small white square with the place's name above it, and
    // a square outline when pointed at.
    const pinSize = Math.max(4, R * 0.016)
    const labelSize = Math.max(10, Math.round(R * 0.042))
    ctx.font = `${labelSize}px ${this.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    PINS.forEach((pin, i) => {
      const p = this.project(pin.lat, pin.lng, view, sinTilt, cosTilt)
      const sx = cx + R * p.x
      const sy = cy - R * p.y
      const shown = p.z > 0.08 && develop > 0.5
      this.pinSpots.push({ x: sx, y: sy, shown })
      if (p.z <= 0.08 || develop <= 0.02) return
      ctx.globalAlpha = view.alpha * develop
      ctx.fillStyle = PIN_WHITE
      ctx.fillRect(sx - pinSize / 2, sy - pinSize / 2, pinSize, pinSize)
      // A dark halo behind the letters keeps them readable over the dots.
      ctx.shadowColor = '#111111'
      ctx.shadowBlur = 5
      ctx.fillText(pin.name, sx, sy - pinSize / 2 - labelSize * 0.45)
      ctx.fillText(pin.name, sx, sy - pinSize / 2 - labelSize * 0.45)
      ctx.shadowBlur = 0
      if (view.hover === i) {
        const k = pinSize / 5
        ctx.lineWidth = 2 * k
        ctx.strokeStyle = PIN_WHITE
        ctx.strokeRect(sx - 6 * k, sy - 6 * k, 12 * k, 12 * k)
      }
    })
    ctx.globalAlpha = 1
  }

  // Which pin is at this point (canvas CSS pixels)? -1 for none.
  pinAt(x: number, y: number): number {
    let best = -1
    let bestDistance = 16
    this.pinSpots.forEach((spot, i) => {
      if (!spot.shown) return
      const d = Math.hypot(spot.x - x, spot.y - y)
      if (d < bestDistance) {
        best = i
        bestDistance = d
      }
    })
    return best
  }

  pinName(index: number): string | null {
    return PINS[index]?.name ?? null
  }
}
