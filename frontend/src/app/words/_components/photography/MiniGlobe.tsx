"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, type PointerEvent } from 'react'
import { GlobeRenderer, type GlobeView } from './globe'

export type MiniGlobeHandle = {
  // Move the globe. Called from scroll handlers, so it never re-renders React;
  // it just schedules a repaint.
  set: (view: Partial<GlobeView>) => void
}

const DEFAULT_VIEW: GlobeView = { lng: -80, lat: 18, develop: 1, alpha: 1, hover: -1 }

// The dot-matrix globe, small. Drag to turn it; point at a pin to select it.
//
//   <MiniGlobe className="aspect-square w-full" />
//   <MiniGlobe ref={globe} view={{ develop: 0 }} />  then  globe.current.set({ lng: -40 })
const MiniGlobe = forwardRef<MiniGlobeHandle, { className?: string; view?: Partial<GlobeView>; label?: string }>(
  function MiniGlobe({ className, view, label = 'a dot-matrix globe with a pin for every place photographed' }, ref) {
    const canvas = useRef<HTMLCanvasElement>(null)
    const renderer = useRef<GlobeRenderer | null>(null)
    const state = useRef<GlobeView>({ ...DEFAULT_VIEW, ...view })
    // How far the reader has turned it by hand, on top of wherever it's set.
    const turned = useRef({ lng: 0, lat: 0 })
    const drag = useRef<{ x: number; y: number; lng: number; lat: number } | null>(null)
    const frame = useRef(0)

    const paint = () => {
      if (frame.current) return
      frame.current = window.requestAnimationFrame(() => {
        frame.current = 0
        const s = state.current
        renderer.current?.draw({
          ...s,
          lng: s.lng + turned.current.lng,
          lat: Math.max(-70, Math.min(70, s.lat + turned.current.lat)),
        })
      })
    }

    useImperativeHandle(ref, () => ({
      set: (next) => {
        Object.assign(state.current, next)
        paint()
      },
    }))

    useEffect(() => {
      const el = canvas.current
      if (!el) return
      const r = new GlobeRenderer(el)
      renderer.current = r
      const fit = () => {
        r.resize()
        paint()
      }
      fit()
      const observer = new ResizeObserver(fit)
      observer.observe(el)
      // Labels are set in the site's font; repaint once it has loaded.
      document.fonts?.ready.then(fit)
      return () => {
        observer.disconnect()
        window.cancelAnimationFrame(frame.current)
        frame.current = 0
        renderer.current = null
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const local = (e: PointerEvent<HTMLCanvasElement>) => {
      const box = e.currentTarget.getBoundingClientRect()
      return { x: e.clientX - box.left, y: e.clientY - box.top, width: box.width }
    }

    const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      const { x, y } = local(e)
      drag.current = { x, y, ...turned.current }
      e.currentTarget.setPointerCapture(e.pointerId)
      // A tap on a touch screen selects the pin under it.
      state.current.hover = renderer.current?.pinAt(x, y) ?? -1
      paint()
    }

    const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
      const { x, y, width } = local(e)
      const d = drag.current
      if (d) {
        // Dragging across the whole globe turns it half way round.
        const perPixel = 180 / width
        turned.current = { lng: d.lng - (x - d.x) * perPixel, lat: d.lat + (y - d.y) * perPixel }
        paint()
        return
      }
      const over = renderer.current?.pinAt(x, y) ?? -1
      if (over !== state.current.hover) {
        state.current.hover = over
        e.currentTarget.style.cursor = over >= 0 ? 'pointer' : 'grab'
        paint()
      }
    }

    const onPointerUp = () => {
      drag.current = null
    }

    const onPointerLeave = () => {
      if (drag.current || state.current.hover < 0) return
      state.current.hover = -1
      paint()
    }

    return (
      <canvas
        ref={canvas}
        role="img"
        aria-label={label}
        className={`block cursor-grab touch-pan-y select-none ${className ?? ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerLeave}
      />
    )
  },
)

export default MiniGlobe
