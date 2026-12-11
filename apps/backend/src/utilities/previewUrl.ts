import { siteOrigin } from './hosts'

const PATHS: Record<string, string> = { articles: '/blog', 'case-studies': '/case-studies', services: '/services' }

/** URL that turns on draft preview and opens the document's page on the site. */
export function previewUrl(collection?: string, slug?: unknown) {
  const base = siteOrigin()
  const prefix = collection ? PATHS[collection] : undefined
  const path = prefix && typeof slug === 'string' && slug ? `${prefix}/${slug}` : prefix || '/'
  return `${base}/next/preview?path=${encodeURIComponent(path)}`
}
