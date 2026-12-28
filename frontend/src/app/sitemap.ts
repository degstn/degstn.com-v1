import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/site'
import { entryPath, publishedEntries } from './words/_lib/entries'
 
export default function sitemap(): MetadataRoute.Sitemap {
  // One address per published /words entry (drafts are left out).
  const wordsEntries: MetadataRoute.Sitemap = publishedEntries.map((entry) => ({
    url: `${SITE_URL}${entryPath(entry.slug)}`,
    lastModified: new Date(entry.date),
    changeFrequency: 'yearly',
    priority: 0.5,
  }))

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/cv`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/git`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/archive`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/photography`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/photography/hardware`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/photography/hardware/camerabag`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/words`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...wordsEntries,
  ]
}
