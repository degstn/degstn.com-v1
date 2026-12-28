"use client";

import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { clamp01, onScrollFrame, prefersReducedMotion, smoothstep, zoneExit } from '../../_lib/scroll'
import { PHOTO_DARK, SITE_LIGHT, mixPalette, removeZone, reportZone } from '../../_lib/theme'
import { Commit } from '../prose'
import { useSectionRegistry } from '../WordsShell'
import MiniGlobe, { type MiniGlobeHandle } from './MiniGlobe'

// The photography chapter of "the overhaul", and the moment the page turns
// into the photography page.
//
// It opens on a pinned screen with the globe on it. Scrolling through that
// screen replays the globe's first three days: it appears as its first draft
// (gray dots on the site's putty background), then the page sinks to the
// photography page's black and the dots turn orange. Everything is tied to
// the scroll position, so it can be scrubbed back and forth.
//
// In light mode the page simply goes light → dark. In dark mode it is already
// the right black, so it comes up to the first draft's light background
// first, then goes dark again with the globe.
export default function PhotographyChapter({ children }: { children: ReactNode }) {
  const chapter = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const globe = useRef<MiniGlobeHandle>(null)
  const registry = useSectionRegistry()

  // Lists itself in the rail like any other section.
  useEffect(() => {
    if (!registry || !chapter.current) return
    return registry.register({ id: 'photography', label: 'photography', el: chapter.current })
  }, [registry])

  useEffect(() => {
    const id = Symbol('photography-chapter')
    const still = prefersReducedMotion()
    // Only repaint the globe when something about it actually changed
    // (it holds still for most of the page).
    let painted = ''

    const off = onScrollFrame(() => {
      if (!opener.current || !chapter.current || !stage.current) return
      const vh = window.innerHeight
      const box = opener.current.getBoundingClientRect()

      // 0 → 1 while the opening screen rises from the bottom of the window
      // to the top, where it pins.
      const arriving = clamp01((vh - box.top) / vh)
      // 0 → 1 across the stretch of scrolling it stays pinned for.
      const pinned = clamp01(-box.top / Math.max(1, box.height - vh))
      // 1 → 0 as the end of the chapter leaves through the top.
      const leaving = zoneExit(chapter.current.getBoundingClientRect().bottom, vh)

      // First draft → shipped, over the middle of the pinned stretch.
      const develop = smoothstep(0.28, 0.72, pinned)

      reportZone(id, Math.min(smoothstep(0.1, 0.85, arriving), leaving), mixPalette(SITE_LIGHT, PHOTO_DARK, develop))

      const alpha = smoothstep(0.2, 0.9, arriving)
      // Scrolling turns it from the Pacific toward Europe.
      const lng = still ? -80 : -112 + (arriving * 0.3 + pinned) * 72
      const signature = `${alpha.toFixed(3)}|${develop.toFixed(3)}|${lng.toFixed(2)}`
      if (signature !== painted && globe.current) {
        painted = signature
        globe.current.set({ alpha, develop, lng })
      }

      const style = stage.current.style
      style.setProperty('--w-draft', (smoothstep(0.4, 0.95, arriving) * (1 - smoothstep(0.26, 0.46, pinned))).toFixed(3))
      style.setProperty('--w-shipped', smoothstep(0.56, 0.78, pinned).toFixed(3))
    })

    return () => {
      off()
      removeZone(id)
    }
  }, [])

  return (
    <div ref={chapter} id="photography" className="scroll-mt-0">
      <div ref={opener} className="h-[210svh]">
        <div ref={stage} className="w-opener sticky top-0 flex h-[100svh] flex-col overflow-hidden">
          <header className="pt-10 md:pt-12">
            <p className="text-xs tracking-tight text-w-accent">part two</p>
            <h2 className="mt-1 text-lg font-bold tracking-tight md:text-xl">photography</h2>
          </header>

          {/* The globe takes whatever square fits between title and caption. */}
          <div className="w-opener-globe relative min-h-0 flex-1">
            <MiniGlobe ref={globe} view={{ alpha: 0, develop: 0, lng: -112, lat: 18 }} className="w-opener-canvas" />
          </div>

          <footer className="relative h-28 shrink-0 text-xs leading-5 sm:h-20">
            <p className="absolute inset-x-0 top-0" style={{ opacity: 'var(--w-draft, 0)' }}>
              december 24, 2024 · the first draft
              <br />
              <Commit sha="ab993d7">added interactive globe with debug points</Commit>
            </p>
            <div className="absolute inset-x-0 top-0" style={{ opacity: 'var(--w-shipped, 0)' }}>
              <p>
                december 27, 2024 · three days later
                <br />
                <Commit sha="bac4d95">added functional photography page, changed styles for cooler look</Commit>
              </p>
              <p className="mt-1 flex gap-4 tracking-tight">
                <span className="text-w-muted">drag to turn it</span>
                <Link href="/photography" className="w-btn">
                  open the real one ↗
                </Link>
              </p>
            </div>
          </footer>
        </div>
      </div>

      <div className="w-flow mt-16">{children}</div>
    </div>
  )
}
