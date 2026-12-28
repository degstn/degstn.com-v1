"use client";

import { useEffect, useRef, type ReactNode } from 'react'
import { useSectionRegistry } from './WordsShell'

// A titled part of an entry. It shows up in the rail's table of contents,
// lights up there while it's on screen, and can be linked to directly:
// /words/{entry}#{id}.
export default function Section({
  id,
  title,
  label,
  children,
}: {
  id: string
  title: string
  // What the rail calls it, if the full title is too long for there.
  label?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const registry = useSectionRegistry()
  const railLabel = label ?? title

  useEffect(() => {
    if (!registry || !ref.current) return
    return registry.register({ id, label: railLabel, el: ref.current })
  }, [registry, id, railLabel])

  return (
    <section ref={ref} id={id} className="w-flow scroll-mt-10">
      <h2>
        {title}
        <a href={`#${id}`} className="w-anchor w-plain" aria-label={`link to the section “${title}”`}>
          #
        </a>
      </h2>
      {children}
    </section>
  )
}
