import type { Entry, EntryModule } from './types'
import * as overhaul from '../_entries/overhaul'
import * as newWebsite from '../_entries/new-website'

// Every entry. To add one: write the file in ../_entries (copy an existing
// one for the shape) and list it here. Order doesn't matter; they sort by date.
const MODULES: EntryModule[] = [overhaul, newWebsite]

// "production" only on the live site. Empty locally, "preview" on the beta
// branch (see next.config.js).
const IS_PRODUCTION = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'

const ALL: Entry[] = MODULES
  .map((m) => ({ ...m.meta, Body: m.default }))
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

// What this deployment shows, newest first: drafts included everywhere except
// production.
export const entries: Entry[] = ALL.filter((e) => !(e.draft && IS_PRODUCTION))

// What search engines and the sitemap are told about: never drafts.
export const publishedEntries: Entry[] = ALL.filter((e) => !e.draft)

export function getEntry(slug: string): Entry | undefined {
  return entries.find((e) => e.slug === slug)
}

// Neighbours for the "older / newer" links at the bottom of an entry.
export function neighbours(slug: string): { newer?: Entry; older?: Entry } {
  const i = entries.findIndex((e) => e.slug === slug)
  if (i === -1) return {}
  return { newer: entries[i - 1], older: entries[i + 1] }
}

export const entryPath = (slug: string) => `/words/${slug}`
