"use client";

import { useEffect, useState } from 'react'
import MiniGlobe from './MiniGlobe'

// The photography page as it looked from september 2025 to february 2026,
// with the "matrix rain" layer that was supposed to be gone: a full-height
// band of 3% green sliding down the page every twenty seconds.
//
// The band's gradient, timing and keyframes are the ones from the old
// DotMatrixGlobe.tsx. "turn it up" is not: it multiplies the green so the
// shape of the thing can actually be seen.
export default function MatrixRain() {
  const [on, setOn] = useState(true)
  const [loud, setLoud] = useState(false)
  // The old page printed the current time as its "last updated" stamp.
  const [stamp, setStamp] = useState('00/00/0000, 00:00:00')

  useEffect(() => {
    setStamp(
      new Date().toLocaleString('en-US', {
        timeZone: 'America/New_York',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }),
    )
  }, [])

  return (
    <figure className="w-full max-w-5xl">
      <div
        className="relative aspect-[16/10] overflow-hidden border border-w-line sm:aspect-[16/9]"
        style={{ background: '#1a1a1a', color: '#f9fafb' }}
      >
        <div className="w-opener-globe absolute inset-x-0 bottom-[-18%] top-[6%]">
          <MiniGlobe
            className="w-opener-canvas"
            view={{ develop: 1, dotColor: '#ff4f00', lng: -55, lat: 0 }}
            label="the photography globe as it looked in late 2025"
          />
        </div>

        <div className="pointer-events-none absolute left-0 top-0 p-3 text-[10px] leading-4 sm:p-4 sm:text-xs">
          <div>back</div>
          <div>/photography</div>
          <div>
            Last updated <span>{stamp} EST</span>
            <br />
            <b>13</b> locations · <b>217</b> photos
          </div>
          <div>Hardware Details</div>
        </div>

        {on && <div className="w-matrix" data-loud={loud || undefined} />}
      </div>

      <figcaption className="mt-2 text-xs leading-5">
        <div className="flex flex-wrap gap-x-4 gap-y-1 tracking-tight">
          <button type="button" className="w-btn" aria-pressed={on} onClick={() => setOn(!on)}>
            {on ? '[matrix rain: on]' : '[matrix rain: off]'}
          </button>
          <button type="button" className="w-btn" aria-pressed={loud} disabled={!on} onClick={() => setLoud(!loud)}>
            {loud ? '[turned up ×7]' : '[turn it up]'}
          </button>
        </div>
        <p className="mt-1 max-w-2xl">
          the page between september 2025 and february 2026. as shipped, the effect is a band of 3% green drifting
          down the screen every 20 seconds: easy to miss, hard to unsee. turned up, you can see its shape.
        </p>
      </figcaption>
    </figure>
  )
}
