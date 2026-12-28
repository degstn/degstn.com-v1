"use client";

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { onScrollFrame } from '../_lib/scroll'
import { invalidateBasePalette } from '../_lib/theme'

// What the rail needs to know about an entry (the layout hands these down so
// the entries themselves stay out of this file's bundle).
export type RailEntry = {
  slug: string
  title: string
  year: string
  draft: boolean
}

type SectionInfo = { id: string; label: string; el: HTMLElement }

type Registry = {
  register: (section: SectionInfo) => () => void
}

const SectionRegistry = createContext<Registry | null>(null)

// <Section> uses this to announce itself to the rail.
export function useSectionRegistry() {
  return useContext(SectionRegistry)
}

const byDocumentOrder = (a: SectionInfo, b: SectionInfo) =>
  a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1

export default function WordsShell({ entries, children }: { entries: RailEntry[]; children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  // /words shows the newest entry; /words/{slug} shows that one.
  const slugInPath = pathname?.split('/').filter(Boolean)[1]
  const activeSlug = slugInPath ?? entries[0]?.slug

  const [sections, setSections] = useState<SectionInfo[]>([])
  const [currentSection, setCurrentSection] = useState<string | null>(null)
  const sectionsRef = useRef<SectionInfo[]>([])
  sectionsRef.current = sections

  const register = useCallback((section: SectionInfo) => {
    setSections((prev) => [...prev.filter((s) => s.id !== section.id), section].sort(byDocumentOrder))
    return () => setSections((prev) => prev.filter((s) => s.el !== section.el))
  }, [])
  const registry = useMemo(() => ({ register }), [register])

  // "You are here": the last section whose heading has passed the upper third
  // of the window.
  useEffect(() => {
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.33
      let current: string | null = null
      sectionsRef.current.forEach((section) => {
        if (section.el.getBoundingClientRect().top <= line) current = section.id
      })
      setCurrentSection(current)
    })
  }, [])

  // /words#some-entry also works as an address for an entry: forward it to
  // /words/some-entry. (A hash that names a section is left to the browser.)
  useEffect(() => {
    if (pathname !== '/words' || !window.location.hash) return
    const wanted = decodeURIComponent(window.location.hash.slice(1))
    if (entries.some((entry) => entry.slug === wanted)) router.replace(`/words/${wanted}`)
  }, [pathname, entries, router])

  // If the reader flips light/dark while on the page, theme zones need to
  // re-read what "normal" looks like.
  useEffect(() => {
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    scheme.addEventListener('change', invalidateBasePalette)
    return () => scheme.removeEventListener('change', invalidateBasePalette)
  }, [])

  const newestYear = entries[0]?.year

  return (
    <SectionRegistry.Provider value={registry}>
      <div className="words-root min-h-screen md:flex">
        {/* Same paddings as every other page's <main>, so "back" sits in the
            exact spot it does on /cv, /git and /archive. */}
        <aside className="no-scrollbar w-full px-4 pt-10 sm:px-5 md:sticky md:top-0 md:h-screen md:w-72 md:shrink-0 md:overflow-y-auto md:px-6 md:pb-12 md:pt-12 lg:w-80 lg:pl-8 lg:pr-6 xl:pl-10">
          <div className="text-sm opacity-50">
            <Link href="/" className="hover:underline">
              back
            </Link>
          </div>
          <p className="mt-10 text-lg font-bold tracking-tight">
            <Link href="/words">words</Link>
          </p>

          <nav aria-label="entries" className="mt-10 flex flex-col gap-1">
            {entries.map((entry, i) => {
              const active = entry.slug === activeSlug
              const showYear = i === 0 || entries[i - 1].year !== entry.year
              return (
                <div key={entry.slug} className="flex gap-6 md:gap-8">
                  <span
                    aria-hidden={!showYear}
                    className={`inline-block w-[5ch] shrink-0 text-right text-lg tabular-nums tracking-tight ${
                      entry.year === newestYear ? 'text-w-accent' : ''
                    } ${showYear ? '' : 'invisible'}`}
                  >
                    {entry.year}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/words/${entry.slug}`}
                      aria-current={active ? 'page' : undefined}
                      className={`text-lg tracking-tight ${active ? 'font-bold' : ''}`}
                    >
                      {entry.title}
                    </Link>
                    {entry.draft && (
                      <span className="w-chamfer-sm ml-2 inline-block bg-w-accent px-1.5 py-0.5 align-middle text-[10px] font-semibold leading-none tracking-tight text-w-bg">
                        draft
                      </span>
                    )}

                    {/* Sections of the open entry, with the current one lit. */}
                    {active && sections.length > 0 && (
                      <ol className="mb-4 mt-2 hidden flex-col gap-1 text-xs tracking-tight md:flex">
                        {sections.map((section) => (
                          <li key={section.id}>
                            <a
                              href={`#${section.id}`}
                              aria-current={currentSection === section.id ? 'location' : undefined}
                              className={`transition-colors duration-150 ${
                                currentSection === section.id ? 'text-w-accent' : 'hover:text-w-accent'
                              }`}
                            >
                              {section.label}
                            </a>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              )
            })}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 px-4 pb-24 pt-10 sm:px-5 md:px-6 md:pt-[6.75rem] lg:px-8 xl:pr-10">
          {children}
        </main>
      </div>
    </SectionRegistry.Provider>
  )
}
