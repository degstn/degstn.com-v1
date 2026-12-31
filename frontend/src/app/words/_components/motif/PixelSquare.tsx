"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowUpRightDots, OPEN_BUTTON_CLASS, PIXEL_CHAMFER_STYLE } from '@/app/openButton'
import { formatDay } from '../../_lib/format'
import { usePixelSnap } from '../../_lib/pixelSnap'
import { Commit } from '../prose'

// The site's one recurring shape: a square (or a bar, or a button) with a
// smaller square bitten out of each corner. This shows every place it is
// used on the git page, the homepage and this page, in the order they got
// it, at actual size and in their own colors. Point at one (or tap it) and
// its top-left corner goes under the loupe, ten times larger, one cell to a
// pixel.
//
// Nothing here is a screenshot. The homepage's button is drawn from the
// homepage's own definition (app/openButton.tsx), which the git page's load
// more button shares. The draft label and the scrubber are this page's own
// classes. The git page's bar, key and tag use the class names written in
// app/git/page.tsx (a page file can't share them, so they are repeated here:
// if that page changes, change these).

// The language key's marker on /git, the first pixel square: 14 wide in a
// 16 box, with 2 off each corner.
const MARKER = 'M3 1H13V3H15V13H13V15H3V13H1V3H3V1Z'

const ORANGE = 'text-international-orange-engineering dark:text-international-orange'
const ORANGE_80 = 'text-international-orange-engineering/80 dark:text-international-orange/80'

// As the git page had them in december 2026.
const LANGUAGES = [
  {
    name: 'TypeScript',
    percent: 91.7,
    fill: 'bg-international-orange-engineering dark:bg-international-orange',
    marker: ORANGE,
    text: ORANGE,
  },
  {
    name: 'CSS',
    percent: 7.4,
    fill: 'bg-international-orange-engineering/75 dark:bg-international-orange/80',
    marker: 'text-international-orange-engineering/75 dark:text-international-orange/80',
    text: ORANGE_80,
  },
  {
    name: 'JavaScript',
    percent: 0.9,
    fill: 'bg-[#b06b47] dark:bg-[#d48f6a]',
    marker: 'text-[#b06b47] dark:text-[#d48f6a]',
    text: 'text-[#b06b47] dark:text-[#d48f6a]',
  },
]

type SpecimenId = 'key' | 'bar' | 'open' | 'more' | 'tag' | 'draft' | 'thumb'

const SPECIMENS: Record<
  SpecimenId,
  {
    name: string
    // How much is off each corner, in pixels.
    notch: number
    // Its fill, as a text color, for the loupe.
    ink: string
    // Its size, where that can't be read off the element (a path, a slider's thumb).
    size?: [number, number]
  }
> = {
  key: { name: 'language key', notch: 2, ink: ORANGE, size: [14, 14] },
  bar: { name: 'language bar', notch: 2, ink: ORANGE },
  open: { name: 'open button', notch: 4, ink: ORANGE },
  more: { name: 'load more button', notch: 4, ink: ORANGE },
  tag: { name: 'environment tag', notch: 2, ink: ORANGE },
  draft: { name: 'draft label', notch: 2, ink: 'text-w-accent' },
  thumb: { name: 'scrubber handle', notch: 2, ink: 'text-w-accent', size: [14, 14] },
}

/* ---- the loupe --------------------------------------------------------- */

// A 16 x 16 pixel window onto a specimen's top-left corner, one pixel of
// margin included, drawn at 10 pixels to the pixel. 161 = 16 cells and the
// line that closes the last one. Everything is on whole pixels: a cell is
// 10 wide, a line is the first pixel of a cell.
const CELLS = 16
const ZOOM = 10
const LOUPE = CELLS * ZOOM + 1

const LOUPE_GRID = Array.from({ length: CELLS + 1 }, (_, i) => {
  const at = i * ZOOM
  return `M${at} 0h1v${LOUPE}h-1zM0 ${at}h${LOUPE}v1h${-LOUPE}z`
}).join('')

// The cells a w x h shape with `notch` off each corner fills, as one path.
function cornerPath(w: number, h: number, notch: number) {
  let d = ''
  for (let y = 0; y < CELLS - 1; y++) {
    for (let x = 0; x < CELLS - 1; x++) {
      if (x >= w || y >= h) continue
      const nearX = Math.min(x, w - 1 - x)
      const nearY = Math.min(y, h - 1 - y)
      if (nearX < notch && nearY < notch) continue
      // +1: the window starts one pixel outside the shape.
      d += `M${(x + 1) * ZOOM} ${(y + 1) * ZOOM}h${ZOOM}v${ZOOM}h${-ZOOM}z`
    }
  }
  return d
}

/* ---- a specimen -------------------------------------------------------- */

type Chosen = { id: SpecimenId; size?: [number, number] }

function Specimen({
  id,
  chosen,
  choose,
  own = false,
  wide = false,
  children,
}: {
  id: SpecimenId
  chosen: SpecimenId
  choose: (next: Chosen) => void
  // True when what's inside takes the keyboard itself (the slider).
  own?: boolean
  // Takes the full width of its row instead of shrinking to fit.
  wide?: boolean
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  const pick = () => {
    // The element marked data-measure is the shape itself; its real size
    // goes to the loupe.
    const shape = ref.current?.querySelector<HTMLElement>('[data-measure]')
    choose({ id, size: shape ? [shape.offsetWidth, shape.offsetHeight] : undefined })
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    pick()
  }

  return (
    <div
      ref={ref}
      className="w-specimen"
      data-wide={wide || undefined}
      data-on={chosen === id || undefined}
      onPointerEnter={pick}
      onFocusCapture={pick}
      onClick={pick}
      {...(own ? {} : { role: 'button', tabIndex: 0, 'aria-pressed': chosen === id, 'aria-label': SPECIMENS[id].name, onKeyDown })}
    >
      {children}
    </div>
  )
}

function Row({ date, page, sha, children }: { date: string; page: string; sha?: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-6 gap-y-3 px-4 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
      <p className="text-xs leading-5">
        <span className="block font-bold tracking-tight">{page}</span>
        <span className="block text-w-muted">{date}</span>
        {sha && <Commit sha={sha} />}
      </p>
      <div className="flex min-w-0 flex-col items-start gap-3">{children}</div>
    </li>
  )
}

export default function PixelSquare() {
  const [chosen, setChosen] = useState<Chosen>({ id: 'key' })
  const [grid, setGrid] = useState(true)
  const loupe = useRef<HTMLDivElement>(null)
  usePixelSnap(loupe, { sticky: true })

  const spec = SPECIMENS[chosen.id]
  const [w, h] = spec.size ?? chosen.size ?? [CELLS, CELLS]
  const props = { chosen: chosen.id, choose: setChosen }

  return (
    <figure className="w-full max-w-5xl">
      <div className="w-own-palette grid border border-w-line lg:grid-cols-[auto_minmax(0,1fr)]">
        {/* the loupe. Where there isn't room for it beside the specimens (a
            phone, or a tablet once the rail has taken its share) it sits above
            them and follows you down the list, so it is still in view when you
            tap one. */}
        <div className="sticky top-0 z-10 flex gap-4 self-start border-b border-w-line bg-w-bg p-4 lg:static lg:block lg:self-stretch lg:border-b-0 lg:border-r">
          <div ref={loupe} className="relative shrink-0" style={{ width: LOUPE }}>
            <svg
              width={LOUPE}
              height={LOUPE}
              viewBox={`0 0 ${LOUPE} ${LOUPE}`}
              className="block"
              role="img"
              aria-label={`the top-left corner of the ${spec.name}, enlarged ten times: ${spec.notch} pixels are missing from the corner`}
            >
              <path className={spec.ink} fill="currentColor" d={cornerPath(w, h, spec.notch)} shapeRendering="crispEdges" />
              {grid && <path className="w-loupe-grid" d={LOUPE_GRID} shapeRendering="crispEdges" />}
            </svg>
          </div>
          <p className="text-xs leading-5 lg:mt-3">
            <span className="block font-bold tracking-tight">{spec.name}</span>
            <span className="block tabular-nums">
              {w} × {h} px, {spec.notch} px off each corner
            </span>
            <span className="block text-w-muted">top-left corner, 10×</span>
          </p>
        </div>

        {/* where it is used, oldest first */}
        <ol className="divide-y divide-w-line">
          <Row page="git page" date={formatDay('2026-02-10')} sha="f75eaf2">
            <Specimen id="bar" wide {...props}>
              <span data-measure className="w-chamfer-sm relative block h-4 w-full overflow-hidden bg-disabled dark:bg-disabled-dark">
                {LANGUAGES.map((lang, i) => (
                  <span
                    key={lang.name}
                    className={`absolute top-0 h-full ${lang.fill}`}
                    style={{
                      left: `${LANGUAGES.slice(0, i).reduce((sum, l) => sum + l.percent, 0)}%`,
                      width: `${lang.percent}%`,
                    }}
                  />
                ))}
              </span>
            </Specimen>
            <Specimen id="key" {...props}>
              <span className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-50">
                {LANGUAGES.map((lang) => (
                  <span key={lang.name} className="inline-flex items-center">
                    <span className="mr-2 inline-flex shrink-0 items-center justify-center">
                      <svg viewBox="0 0 16 16" className={`${lang.marker} h-4 w-4`} aria-hidden="true">
                        <path d={MARKER} fill="currentColor" />
                      </svg>
                    </span>
                    <span className="px-1 font-medium">{lang.name}</span>
                    <span className={`${lang.text} px-1 font-medium`}>{lang.percent.toFixed(1)}%</span>
                  </span>
                ))}
              </span>
            </Specimen>
          </Row>

          <Row page="homepage" date={formatDay('2026-06-11')} sha="5290e39">
            <Specimen id="open" {...props}>
              <span data-measure className={OPEN_BUTTON_CLASS} style={PIXEL_CHAMFER_STYLE}>
                open
                <ArrowUpRightDots size={12} />
              </span>
            </Specimen>
          </Row>

          <Row page="git page" date={formatDay('2026-07-06')} sha="a9fdd0a">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Specimen id="more" {...props}>
                <span data-measure className={OPEN_BUTTON_CLASS} style={PIXEL_CHAMFER_STYLE}>
                  load more
                </span>
              </Specimen>
              <Specimen id="tag" {...props}>
                <span
                  data-measure
                  className="w-chamfer-sm block bg-international-orange-engineering px-1.5 py-0.5 text-[10px] font-semibold leading-normal tracking-tight text-gray-50 dark:bg-international-orange dark:text-bgDark"
                >
                  production
                </span>
              </Specimen>
            </div>
          </Row>

          <Row page="this page" date="december 2026">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Specimen id="draft" {...props}>
                <span
                  data-measure
                  className="w-chamfer-sm block bg-w-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none tracking-tight text-w-bg"
                >
                  draft
                </span>
              </Specimen>
              <Specimen id="thumb" own {...props}>
                <input
                  type="range"
                  className="w-range"
                  style={{ width: '9rem' }}
                  min={0}
                  max={100}
                  defaultValue={50}
                  aria-label="a scrubber like the one under the homepage history, to try"
                />
              </Specimen>
            </div>
          </Row>
        </ol>
      </div>

      <figcaption className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs leading-5">
        <button type="button" className="w-btn tracking-tight" aria-pressed={grid} onClick={() => setGrid(!grid)}>
          {grid ? '[grid: on]' : '[grid: off]'}
        </button>
        <span>the real elements, at their real size, oldest first. pick one to put its corner under the loupe.</span>
      </figcaption>
    </figure>
  )
}
