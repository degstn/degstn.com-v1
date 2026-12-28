"use client";

import Image from 'next/image'
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

type Side = string | ReactNode

// Before / after, with a divider to drag. Each side is an image path or any
// element; leave a side out and it shows a "screenshot soon" placeholder.
//
//   <Compare before="/old-modal.png" after="/new-modal.png" ratio="16 / 10" />
//   <Compare before={<OldPin />} after={<NewPin />} beforeLabel="2024" afterLabel="2026" />
export default function Compare({
  before,
  after,
  beforeLabel = 'before',
  afterLabel = 'after',
  ratio = '16 / 10',
  start = 50,
  caption,
  className = 'max-w-5xl',
}: {
  before?: Side
  after?: Side
  beforeLabel?: string
  afterLabel?: string
  ratio?: string
  // Where the divider starts, 0 (all "after") to 100 (all "before").
  start?: number
  caption?: ReactNode
  className?: string
}) {
  const [position, setPosition] = useState(start)
  const frame = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const moveTo = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect()
    if (!box || box.width === 0) return
    setPosition(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)))
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    moveTo(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX)
  }
  const onPointerUp = () => {
    dragging.current = false
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - step))
    else if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + step))
    else if (e.key === 'Home') setPosition(0)
    else if (e.key === 'End') setPosition(100)
    else return
    e.preventDefault()
  }

  const labelClass =
    'pointer-events-none absolute top-2 bg-w-bg px-1.5 py-0.5 text-[10px] font-semibold leading-none tracking-tight text-w-fg transition-opacity duration-150'

  return (
    <figure className={`w-full ${className}`}>
      <div
        ref={frame}
        role="slider"
        tabIndex={0}
        aria-label={`compare ${beforeLabel} and ${afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${beforeLabel}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="relative w-full cursor-ew-resize touch-pan-y select-none overflow-hidden border border-w-line"
        style={{ aspectRatio: ratio } as CSSProperties}
      >
        <div className="absolute inset-0">
          <Layer side={after} label={afterLabel} align="right" />
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Layer side={before} label={beforeLabel} align="left" />
        </div>

        <span className={`${labelClass} left-2`} style={{ opacity: position > 12 ? 1 : 0 }}>
          {beforeLabel}
        </span>
        <span className={`${labelClass} right-2`} style={{ opacity: position < 88 ? 1 : 0 }}>
          {afterLabel}
        </span>

        {/* the divider: a 1px rule with a chamfered grip */}
        <div className="pointer-events-none absolute inset-y-0 w-px bg-w-accent" style={{ left: `${position}%` }}>
          <span className="w-chamfer-sm absolute left-1/2 top-1/2 h-6 w-3 -translate-x-1/2 -translate-y-1/2 bg-w-accent" />
        </div>
      </div>
      {caption && <figcaption className="mt-2 text-xs leading-5">{caption}</figcaption>}
    </figure>
  )
}

function Layer({ side, label, align }: { side?: Side; label: string; align: 'left' | 'right' }) {
  if (typeof side === 'string') {
    // A file of ours (it lives in /public): let Next resize it for the
    // screen and load it only when it is about to be seen.
    if (side.startsWith('/')) {
      return (
        <Image
          src={side}
          alt={label}
          fill
          sizes="(min-width: 1280px) 1024px, 100vw"
          draggable={false}
          className="object-cover"
        />
      )
    }
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={side} alt={label} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
  }
  if (side) return <>{side}</>
  // Nothing supplied yet: each half says so, on its own side of the divider.
  return (
    <div className={`flex h-full w-full items-center bg-w-bg px-[8%] ${align === 'left' ? 'justify-start' : 'justify-end'}`}>
      <span className="text-xs tracking-tight text-w-line">screenshot soon</span>
    </div>
  )
}
