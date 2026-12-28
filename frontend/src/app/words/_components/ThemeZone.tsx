"use client";

import { useEffect, useRef, type ReactNode } from 'react'
import { clamp01, onScrollFrame, zoneExit } from '../_lib/scroll'
import { removeZone, reportZone, type Palette } from '../_lib/theme'

// Wrap part of an entry in this and the whole page fades to another palette
// as that part scrolls into view, then fades back as it leaves. The fade is
// tied to the scroll position, not to a timer.
//
//   <ThemeZone to={PHOTO_DARK}> … </ThemeZone>
//   <ThemeZone to={{ light: PHOTO_DARK, dark: SITE_LIGHT }}> … </ThemeZone>
//
// `to` is one palette, or one per reader setting (light mode / dark mode).
export default function ThemeZone({
  to,
  children,
  className,
}: {
  to: Palette | { light: Palette; dark: Palette }
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const target = useRef(to)
  target.current = to

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const id = Symbol('theme-zone')
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')

    const off = onScrollFrame(() => {
      const box = el.getBoundingClientRect()
      const vh = window.innerHeight
      // Fades in while the zone's top edge climbs from 85% to 35% of the
      // window; fades out while its bottom edge climbs from 65% to 15%.
      const entering = clamp01((vh * 0.85 - box.top) / (vh * 0.5))
      const leaving = zoneExit(box.bottom, vh)
      const t = target.current
      const palette = 'bg' in t ? t : scheme.matches ? t.dark : t.light
      reportZone(id, Math.min(entering, leaving), palette)
    })

    return () => {
      off()
      removeZone(id)
    }
  }, [])

  return (
    <div ref={ref} className={`w-zone w-flow ${className ?? ''}`}>
      {children}
    </div>
  )
}
