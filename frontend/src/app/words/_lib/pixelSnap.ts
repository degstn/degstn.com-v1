"use client";

import { useEffect, type RefObject } from 'react'
import { onScrollFrame } from './scroll'

// Nudges an element (by less than a pixel) so its top-left corner sits on a
// whole pixel of the page. Give the element `position: relative`.
//
// Layout is free to put a box at a fraction of a pixel: one 24.5px line of
// text above it is enough. Browsers usually round that away when they paint,
// but not always. Safari on a 3x screen, once the page has scrolled, paints
// an <svg> a fraction of a device pixel off, and a grid of one-pixel lines
// comes out four device pixels thick one way and three the other. A drawing
// that has to land on whole pixels starts from a whole pixel instead.
//
// `sticky`: the element sits inside something that sticks as the page
// scrolls, so where it is on the page changes with the scroll position and
// the nudge has to be worked out again as it goes.
export function usePixelSnap(ref: RefObject<HTMLElement | null>, { sticky = false }: { sticky?: boolean } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // The nudge currently applied.
    let dx = 0
    let dy = 0

    const snap = () => {
      const page = document.documentElement.getBoundingClientRect()
      const box = el.getBoundingClientRect()
      // Where it sits on the page with no nudge at all.
      const x = box.left - page.left - dx
      const y = box.top - page.top - dy
      const nextX = Math.round(x) - x
      const nextY = Math.round(y) - y
      if (Math.abs(nextX - dx) < 0.005 && Math.abs(nextY - dy) < 0.005) return
      dx = nextX
      dy = nextY
      el.style.left = `${dx}px`
      el.style.top = `${dy}px`
    }

    snap()
    // Anything that changes the length of the page can move it: a resize, a
    // font or an image arriving above it.
    const watcher = new ResizeObserver(snap)
    watcher.observe(document.documentElement)
    window.addEventListener('resize', snap)
    const stopFollowing = sticky ? onScrollFrame(snap) : undefined
    return () => {
      watcher.disconnect()
      window.removeEventListener('resize', snap)
      stopFollowing?.()
      el.style.left = ''
      el.style.top = ''
    }
  }, [ref, sticky])
}
