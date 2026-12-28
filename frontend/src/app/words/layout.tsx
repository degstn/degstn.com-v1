import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { SITE_NAME } from '@/data/site'
import WordsShell from './_components/WordsShell'
import { entries } from './_lib/entries'
import { yearOf } from './_lib/format'
import './words.css'

export const metadata: Metadata = {
  title: {
    default: 'words',
    // A layout that sets a title drops the inherited template for the routes
    // below it, so restate it for /words/{entry}.
    template: `%s - ${SITE_NAME}`,
  },
  description: 'Long-form writing, starting with the story of how this portfolio came to be.',
}

// The rail (back, the list of entries, the open entry's sections) lives here
// so it stays put while moving between entries; only the article swaps.
export default function WordsLayout({ children }: { children: ReactNode }) {
  const rail = entries.map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    year: yearOf(entry.date),
    draft: !!entry.draft,
  }))
  return <WordsShell entries={rail}>{children}</WordsShell>
}
