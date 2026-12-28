"use client";

import { useRef, useState, type ReactNode } from 'react'
import { ARROW_DOTS_BOX, ArrowUpRightDotsArt } from '@/app/openButton'
import { ICONS } from '@/app/photography/icons'
import { usePixelSnap } from '../../_lib/pixelSnap'

// Every icon the photography page and the homepage draw themselves. These
// are the shapes those pages use (imported from them, not copied), shown on
// the photo viewer's own button: orange on black, swapped when pressed.
//
// [grid] puts the 24-unit grid they were drawn on under each one. To keep
// that grid on whole pixels, the sheet draws every icon at exactly 2 pixels
// to the unit. The box is 49 pixels: 24 units, and one more pixel for the
// last line. Each line is one pixel wide and there is one every 4 pixels
// (2 units). Icon and grid share one <svg>, so they cannot drift apart.
//
// That only holds if the <svg> itself starts on a whole pixel, so the sheet
// is nudged onto one (usePixelSnap) and words.css keeps every offset inside
// it whole: see .w-icons there.
const UNIT = 2
const BOX = 24 * UNIT + 1
// Half a pixel, in units: the margin that puts each line's middle on a unit.
const HALF = 0.5 / UNIT
const SPAN = BOX / UNIT
const VIEW_BOX = `${-HALF} ${-HALF} ${SPAN} ${SPAN}`

// All 26 lines as one shape, so they don't double up where they cross.
const GRID = Array.from({ length: 13 }, (_, i) => {
  const at = i * 2 - HALF
  const thick = 1 / UNIT
  return (
    `M${at} ${-HALF}h${thick}v${SPAN}h${-thick}z` + // down
    `M${-HALF} ${at}h${SPAN}v${thick}h${-SPAN}z` // across
  )
}).join('')

// The homepage's arrow has a box of its own (21.07 units). Fit it to this one.
const ARROW_SCALE = 24 / Number(ARROW_DOTS_BOX.split(' ')[2])

const SHEET: { name: string; where: string; art: ReactNode }[] = [
  { name: 'fullscreen', where: 'photo viewer', art: ICONS.fullscreen },
  { name: 'exit fullscreen', where: 'photo viewer', art: ICONS.exitFullscreen },
  { name: 'close', where: 'photo viewer', art: ICONS.close },
  { name: 'previous', where: 'photo viewer', art: ICONS.previous },
  { name: 'next', where: 'photo viewer', art: ICONS.next },
  { name: 'photo info', where: 'photo viewer', art: ICONS.info },
  { name: 'crop to fill', where: 'gallery', art: ICONS.cropFill },
  { name: 'fit whole photo', where: 'gallery', art: ICONS.cropFit },
  {
    name: 'open',
    where: 'homepage',
    art: (
      <g transform={`scale(${ARROW_SCALE})`}>
        <ArrowUpRightDotsArt />
      </g>
    ),
  },
]

export default function IconSheet() {
  const [grid, setGrid] = useState(false)
  const sheet = useRef<HTMLUListElement>(null)
  usePixelSnap(sheet)

  return (
    <figure className="w-icons-frame w-full max-w-5xl">
      <ul ref={sheet} className="w-icons relative grid grid-cols-3 border-l border-t border-w-line sm:grid-cols-5 lg:grid-cols-9">
        {SHEET.map((icon) => (
          <li key={icon.name} className="w-icon-cell border-b border-r border-w-line">
            <div className="w-icon-tile">
              <svg width={BOX} height={BOX} viewBox={VIEW_BOX} aria-hidden="true">
                {grid && <path className="w-icon-grid" d={GRID} shapeRendering="crispEdges" />}
                {icon.art}
              </svg>
            </div>
            <p className="px-2 pb-2 text-center text-[10px] leading-4 tracking-tight">
              {icon.name}
              <span className="block text-w-muted">{icon.where}</span>
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs leading-5">
        <button type="button" className="w-btn tracking-tight" aria-pressed={grid} onClick={() => setGrid(!grid)}>
          {grid ? '[grid: on]' : '[grid: off]'}
        </button>
        <span>the site’s own icons, straight from the code. hover one for its pressed state.</span>
      </figcaption>
    </figure>
  )
}
