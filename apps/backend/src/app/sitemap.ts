import type { MetadataRoute } from 'next'
import { getArticles, getCaseStudies, getServices } from '@/frontend/lib/payload'
import { siteUrl } from '@/frontend/lib/format'

export const revalidate = 3600

type Doc = { slug?: string | null; updatedAt: string; meta?: { prevent_indexing?: boolean | null } | null }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const [articles, cases, services] = await Promise.all([getArticles({ limit: 1000 }), getCaseStudies({ limit: 1000 }), getServices()])
  const entries = (prefix: string, docs: Doc[]) =>
    docs.filter((d) => d.slug && !d.meta?.prevent_indexing).map((d) => ({ url: `${base}${prefix}/${d.slug}`, lastModified: d.updatedAt }))

  return [
    ...['', '/about', '/services', '/case-studies', '/blog', '/contact', '/privacy-policy', '/terms-of-service'].map((p) => ({ url: `${base}${p}` })),
    ...entries('/services', services as Doc[]),
    ...entries('/case-studies', cases.docs as Doc[]),
    ...entries('/blog', articles.docs as Doc[]),
  ]
}
