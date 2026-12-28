"use client";

import type { CSSProperties, KeyboardEvent } from 'react'
import { mixColor, parseColor } from '../../_lib/color'
import { lerp, smoothstep } from '../../_lib/scroll'
import { ERA_FONTS } from './fonts'
import type { Scene, SceneItem } from './scenes'

// Draws a homepage from measured data (scenes.ts), or any point in between
// two of them: things that exist in both travel from their old place, size
// and color to the new; things that exist in only one fade.

// A length in the original page's pixels, scaled to however wide the frame is.
const u = (n: number) => `calc(var(--u) * ${Math.round(n * 100) / 100})`

const rgba = (hex: string, alpha: number) => {
  if (alpha >= 1) return hex
  const [r, g, b] = parseColor(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export const sceneBackground = (scene: Scene, dark: boolean) => (dark && scene.bgd ? scene.bgd : scene.bg)

// One thing to draw: where and how, plus the scene item its content comes from.
type Drawn = {
  key: string
  item: SceneItem
  x: number
  y: number
  w?: number
  h?: number
  size: number
  weight: number
  spacing: number
  // text / icon color. Two different values make a left-to-right gradient.
  c1?: string
  c2?: string
  fill?: string
  border?: [number, string]
  opacity: number
}

function resolve(item: SceneItem, dark: boolean, key: string): Drawn {
  const color = (dark && item.cd) || item.c || undefined
  const fillHex = dark && item.bgd !== undefined ? item.bgd : item.bg
  const fillAlpha = dark && item.bad !== undefined ? item.bad : item.ba ?? 1
  return {
    key,
    item,
    x: item.x,
    y: item.y,
    w: item.w,
    h: item.h,
    size: item.s ?? 0,
    weight: item.wt ?? 400,
    spacing: item.ls ?? 0,
    c1: item.g ? item.g[0] : color,
    c2: item.g ? item.g[1] : color,
    fill: fillHex ? rgba(fillHex, fillAlpha) : undefined,
    border: item.bd ? [item.bd[0] as number, (dark && item.bdd) || (item.bd[1] as string)] : undefined,
    opacity: item.o ?? 1,
  }
}

const mixMaybe = (a: string | undefined, b: string | undefined, f: number) =>
  a && b ? mixColor(a, b, f) : f < 0.5 ? a : b

// Between two states of the same element. `content` decides which text (or
// icon, or image) is shown while it travels.
function between(a: Drawn, b: Drawn, f: number, content: Drawn, opacity: number, key: string): Drawn {
  return {
    key,
    item: content.item,
    x: lerp(a.x, b.x, f),
    y: lerp(a.y, b.y, f),
    w: a.w !== undefined && b.w !== undefined ? lerp(a.w, b.w, f) : content.w,
    h: a.h !== undefined && b.h !== undefined ? lerp(a.h, b.h, f) : content.h,
    size: lerp(a.size, b.size, f),
    weight: lerp(a.weight, b.weight, f),
    spacing: lerp(a.spacing, b.spacing, f),
    c1: mixMaybe(a.c1, b.c1, f),
    c2: mixMaybe(a.c2, b.c2, f),
    fill: f < 0.5 ? a.fill : b.fill,
    border: f < 0.5 ? a.border : b.border,
    opacity: lerp(a.opacity, b.opacity, f) * opacity,
  }
}

const sameGlyphs = (a: SceneItem, b: SceneItem) =>
  a.t === b.t && a.f === b.f && a.it === b.it && a.lh === b.lh && a.n === b.n && a.src === b.src

function blend(from: Scene, to: Scene, f: number, darkFrom: boolean, darkTo: boolean): Drawn[] {
  const keyOf = (item: SceneItem) => `${item.k}:${item.id}`
  if (f <= 0 || from === to) return from.items.map((item) => resolve(item, darkFrom, keyOf(item)))
  if (f >= 1) return to.items.map((item) => resolve(item, darkTo, keyOf(item)))

  const next = new Map<string, SceneItem>()
  to.items.forEach((item) => next.set(keyOf(item), item))
  const shared = new Set<string>()
  const out: Drawn[] = []

  from.items.forEach((item) => {
    const key = keyOf(item)
    const a = resolve(item, darkFrom, key)
    const match = next.get(key)
    if (!match) {
      out.push({ ...a, opacity: a.opacity * (1 - f) })
      return
    }
    shared.add(key)
    const b = resolve(match, darkTo, key)
    if (sameGlyphs(item, match)) {
      out.push(between(a, b, f, f < 0.5 ? a : b, 1, key))
    } else {
      // Same element, different letters (Stelio → stelio, serif → mono):
      // two copies travel together while one dissolves into the other.
      const swap = smoothstep(0.3, 0.7, f)
      out.push(between(a, b, f, a, 1 - swap, `${key}:from`))
      out.push(between(a, b, f, b, swap, `${key}:to`))
    }
  })
  to.items.forEach((item) => {
    const key = keyOf(item)
    if (shared.has(key)) return
    const b = resolve(item, darkTo, key)
    out.push({ ...b, opacity: b.opacity * f })
  })
  return out
}

/* Icons the old homepages used, as they were in the code. */
const ICONS: Record<string, { box: string; paths: { d: string; evenodd?: boolean }[]; rect?: [number, number, number, number] }> = {
  github: {
    box: '0 0 45.8 44.67',
    paths: [
      {
        evenodd: true,
        d: 'M22.9,0C10.25,0,0,10.25,0,22.9c0,10.13,6.55,18.69,15.66,21.73,1.15.2,1.57-.49,1.57-1.09,0-.54-.03-2.35-.03-4.26-5.75,1.06-7.24-1.4-7.7-2.69-.26-.66-1.37-2.69-2.35-3.23-.8-.43-1.95-1.49-.03-1.52,1.8-.03,3.09,1.66,3.52,2.35,2.06,3.46,5.35,2.49,6.67,1.89.2-1.49.8-2.49,1.46-3.06-5.1-.57-10.42-2.55-10.42-11.31,0-2.49.89-4.55,2.35-6.15-.23-.57-1.03-2.92.23-6.07,0,0,1.92-.6,6.3,2.35,1.83-.52,3.78-.77,5.72-.77s3.89.26,5.72.77c4.38-2.98,6.3-2.35,6.3-2.35,1.26,3.15.46,5.5.23,6.07,1.46,1.6,2.35,3.64,2.35,6.15,0,8.79-5.35,10.73-10.45,11.31.83.72,1.55,2.09,1.55,4.24,0,3.06-.03,5.52-.03,6.3,0,.6.43,1.32,1.57,1.09,4.55-1.53,8.5-4.46,11.29-8.35,2.8-3.9,4.3-8.57,4.31-13.37C45.8,10.25,35.55,0,22.9,0Z',
      },
    ],
  },
  linkedin: {
    box: '0 0 44.92 44.92',
    paths: [
      {
        evenodd: true,
        d: 'M44.92,25.96v18.96h-9.23v-15.72c0-4.31-1.64-6.72-5.05-6.72-3.71,0-5.65,2.51-5.65,6.72v15.72h-8.9V14.97h8.9v4.03s2.68-4.95,9.03-4.95,10.9,3.88,10.9,11.9Z',
      },
      { evenodd: true, d: 'M10.97,5.53c0,3.05-2.45,5.52-5.49,5.52S0,8.58,0,5.53,2.45,0,5.49,0s5.49,2.47,5.49,5.53Z' },
    ],
    rect: [0.89, 14.97, 9.28, 29.95],
  },
  branch: {
    box: '0 0 16 16',
    paths: [
      {
        evenodd: true,
        d: 'M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z',
      },
    ],
  },
  arrow: {
    box: '0 0 21.07 21.07',
    paths: [
      {
        d: 'M1.02,20.05c-.26-.26-.4-.56-.4-.9,0-.38.13-.7.4-.94.26-.24.56-.36.9-.36.38,0,.7.12.94.36.24.24.36.55.36.94,0,.34-.12.64-.36.9-.24.26-.55.4-.94.4-.34,0-.64-.13-.9-.4ZM5.48,15.59c-.26-.26-.4-.56-.4-.9,0-.38.13-.7.4-.94.26-.24.56-.36.9-.36.38,0,.7.12.94.36.24.24.36.55.36.94,0,.34-.12.64-.36.9-.24.26-.55.4-.94.4-.34,0-.64-.13-.9-.4ZM4.63,3.24c-.39-.39-.59-.83-.59-1.33,0-.57.19-1.03.59-1.38.39-.35.83-.53,1.33-.53.57,0,1.03.18,1.38.53.35.36.53.82.53,1.38,0,.5-.18.94-.53,1.33-.36.39-.82.59-1.38.59-.5,0-.94-.19-1.33-.59ZM9.94,11.12c-.26-.26-.4-.56-.4-.9,0-.38.13-.7.4-.94.26-.24.56-.36.9-.36.38,0,.7.12.94.36.24.24.36.55.36.94,0,.34-.12.64-.36.9-.24.26-.55.4-.94.4-.34,0-.64-.13-.9-.4ZM11.23,3.24c-.39-.39-.59-.83-.59-1.33,0-.57.19-1.03.59-1.38.39-.35.83-.53,1.33-.53.57,0,1.03.18,1.38.53.35.36.53.82.53,1.38,0,.5-.18.94-.53,1.33-.36.39-.82.59-1.38.59-.5,0-.94-.19-1.33-.59ZM17.82,3.24c-.39-.39-.59-.83-.59-1.33,0-.57.19-1.03.59-1.38.39-.35.83-.53,1.33-.53.57,0,1.03.18,1.38.53.35.36.53.82.53,1.38,0,.5-.18.94-.53,1.33-.36.39-.82.59-1.38.59-.5,0-.94-.19-1.33-.59ZM17.82,9.84c-.39-.39-.59-.83-.59-1.33,0-.57.19-1.03.59-1.38.39-.35.83-.53,1.33-.53.57,0,1.03.18,1.38.53.35.36.53.82.53,1.38,0,.5-.18.94-.53,1.33-.36.39-.82.59-1.38.59-.5,0-.94-.19-1.33-.59ZM17.82,16.44c-.39-.39-.59-.83-.59-1.33,0-.57.19-1.03.59-1.38.39-.35.83-.53,1.33-.53.57,0,1.03.18,1.38.53.35.36.53.82.53,1.38,0,.5-.18.94-.53,1.33-.36.39-.82.59-1.38.59-.5,0-.94-.19-1.33-.59Z',
      },
    ],
  },
}

const chamfer = (n: number) => {
  const a = u(n)
  const b = `calc(100% - ${a})`
  return `polygon(${a} 0, ${b} 0, ${b} ${a}, 100% ${a}, 100% ${b}, ${b} ${b}, ${b} 100%, ${a} 100%, ${a} ${b}, 0 ${b}, 0 ${a}, ${a} ${a})`
}

// Years, separators and the parts of an open project aren't links.
const NOT_A_LINK = /^(y\d{4}|lt|dot|version|branch|m-|p-|h-)/

export type StageProps = {
  from: Scene
  to: Scene
  // 0 = `from`, 1 = `to`
  f: number
  dark: boolean
  // Whether it responds to the pointer (off while it's mid-transition).
  live: boolean
  // How links answer a hover: the old underline, or today's bracket hints
  // (a map of element id → hint text).
  hover?: 'underline' | Record<string, string>
  onAct?: (action: 'open' | 'close') => void
}

export default function Stage({ from, to, f, dark, live, hover, onAct }: StageProps) {
  const drawn = blend(from, to, f, dark && !!from.bgd, dark && !!to.bgd)
  const hints = typeof hover === 'object' ? hover : null

  return (
    <div className="w-scene" style={{ '--vw': from.w } as CSSProperties} aria-hidden={!live || undefined}>
      {drawn.map((d) => {
        const item = d.item
        const base: CSSProperties = { left: u(d.x), top: u(d.y), opacity: d.opacity < 1 ? d.opacity : undefined }
        const action = live && item.a && onAct ? item.a : undefined
        const actProps = action
          ? {
              role: 'button',
              tabIndex: 0,
              onClick: () => onAct!(action),
              onKeyDown: (e: KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onAct!(action)
                }
              },
            }
          : {}

        if (item.k === 'b') {
          return (
            <div
              key={d.key}
              style={{
                ...base,
                width: u(d.w ?? 0),
                height: u(d.h ?? 0),
                background: d.fill,
                border: d.border ? `${u(d.border[0])} solid ${d.border[1]}` : undefined,
                borderRadius: item.r ? u(item.r) : undefined,
                clipPath: item.ch ? chamfer(4) : undefined,
              }}
            />
          )
        }

        if (item.k === 'm') {
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={d.key}
              src={item.src}
              alt=""
              loading="lazy"
              draggable={false}
              style={{
                ...base,
                width: u(d.w ?? 0),
                height: u(d.h ?? 0),
                objectFit: 'contain',
                border: d.border ? `${u(d.border[0])} solid ${d.border[1]}` : undefined,
              }}
            />
          )
        }

        if (item.k === 'i') {
          const icon = ICONS[item.n ?? '']
          if (!icon) return null
          return (
            <svg
              key={d.key}
              viewBox={icon.box}
              fill="currentColor"
              style={{ ...base, width: u(d.w ?? 0), height: u(d.h ?? 0), color: d.c1 }}
            >
              {icon.paths.map((p, i) => (
                <path key={i} d={p.d} fillRule={p.evenodd ? 'evenodd' : undefined} />
              ))}
              {icon.rect && <rect x={icon.rect[0]} y={icon.rect[1]} width={icon.rect[2]} height={icon.rect[3]} />}
            </svg>
          )
        }

        // text
        const scale = item.s ? d.size / item.s : 1
        const wrapped = item.lh !== undefined
        const gradient = d.c1 !== d.c2
        const isLink = live && !NOT_A_LINK.test(item.id)
        const hint = isLink && hints ? hints[item.id] : undefined
        const style: CSSProperties = {
          ...base,
          // A wrapped block is placed by its first line; pull it up by half
          // the extra leading so that line lands where it was measured.
          top: wrapped ? u(d.y - ((item.lh! - (item.h ?? item.lh!)) / 2) * scale) : base.top,
          fontFamily: ERA_FONTS[item.f ?? 2],
          fontSize: u(d.size),
          fontWeight: Math.round(d.weight),
          fontStyle: item.it ? 'italic' : undefined,
          letterSpacing: d.spacing ? u(d.spacing) : undefined,
          lineHeight: wrapped ? u(item.lh! * scale) : 'normal',
          width: wrapped && item.al ? u((item.w ?? 0) * scale) : undefined,
          textAlign: item.al ? 'center' : undefined,
          ...(gradient
            ? {
                backgroundImage: `linear-gradient(to right, ${d.c1}, ${d.c2})`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }
            : { color: d.c1 }),
        }
        const className = [
          isLink && hover === 'underline' ? 'w-era-link' : '',
          hint ? 'w-era-hinted' : '',
          action ? 'w-era-act' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <span key={d.key} className={className || undefined} style={style} {...actProps}>
            {item.t}
            {hint && <span className="w-era-hint">{hint}</span>}
          </span>
        )
      })}
    </div>
  )
}
