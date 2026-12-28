import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PERSON_NAME, SITE_NAME } from '@/data/site'
import EntryView from '../_components/EntryView'
import { entries, entryPath, getEntry } from '../_lib/entries'

type PageProps = {
  params: Promise<{ slug: string }>
}

// One static page per entry; any other /words/{something} is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return entries.map((entry) => ({ slug: entry.slug }))
}

// Each entry carries its own title, description and preview card, so a
// shared link looks like a page of its own rather than "words".
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const entry = getEntry(slug)
  if (!entry) return {}
  const path = entryPath(entry.slug)
  return {
    title: entry.title,
    description: entry.summary,
    alternates: { canonical: path },
    // No title/description here: Next fills them from the two above.
    openGraph: {
      type: 'article',
      url: path,
      siteName: SITE_NAME,
      locale: 'en_US',
      publishedTime: entry.date,
      authors: [PERSON_NAME],
      images: [
        entry.image
          ? { url: entry.image, alt: entry.title }
          : { url: '/main-og.jpg', alt: 'portfolio banner image', width: 1200, height: 630 },
      ],
    },
    // Drafts are reachable on preview deployments but shouldn't be indexed.
    robots: entry.draft ? { index: false, follow: false } : undefined,
  }
}

export default async function EntryPage({ params }: PageProps) {
  const { slug } = await params
  const entry = getEntry(slug)
  if (!entry) notFound()
  return <EntryView entry={entry} />
}
