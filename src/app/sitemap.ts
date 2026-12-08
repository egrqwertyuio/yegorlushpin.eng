import type { MetadataRoute } from 'next'
import { projectsData } from '@/lib/data'

const base = 'https://yegorlushpin.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = projectsData.flatMap((p) => ('slug' in p && p.slug ? [p.slug as string] : []))
  return [
    { url: base },
    { url: `${base}/ev4` },
    ...slugs.map((slug) => ({ url: `${base}/projects/${slug}` })),
  ]
}
