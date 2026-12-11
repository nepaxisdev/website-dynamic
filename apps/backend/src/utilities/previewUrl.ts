const PATHS: Record<string, string> = { articles: '/blog', 'case-studies': '/case-studies', services: '/services' }

/** URL that turns on draft preview and opens the document's page on the site. */
export function previewUrl(collection?: string, slug?: unknown) {
  const base = (process.env.PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
  const prefix = collection ? PATHS[collection] : undefined
  const path = prefix && typeof slug === 'string' && slug ? `${prefix}/${slug}` : prefix || '/'
  return `${base}/next/preview?path=${encodeURIComponent(path)}`
}
