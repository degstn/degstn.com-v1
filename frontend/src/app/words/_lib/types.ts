import type { ComponentType } from 'react'

// What an entry file declares about itself. Everything the rail, the page
// <head>, the sitemap and the link previews need comes from here.
export type EntryMeta = {
  // The entry's address: /words/{slug}. Pick it once; changing it later
  // breaks every link that was shared.
  slug: string
  title: string
  // ISO day, e.g. "2024-12-27".
  date: string
  // One or two sentences. Shown under the title and used as the link-preview
  // description.
  summary: string
  // Drafts render locally and on preview deployments (the beta branch) but
  // are left out of production, the sitemap and search results.
  draft?: boolean
  // Optional link-preview image (a path in /public or a full url).
  image?: string
}

// An entry file: `export const meta` plus a default-exported component.
export type EntryModule = {
  meta: EntryMeta
  default: ComponentType
}

export type Entry = EntryMeta & { Body: ComponentType }
