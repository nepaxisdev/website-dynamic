import type { Metadata } from 'next'
import { siteUrl } from './format'

type PageMeta = {
  title: string
  description?: string | null
  path: string
  image?: string | null
  type?: 'website' | 'article'
  publishedTime?: string | null
}

/**
 * Open Graph + Twitter card fields for a detail page, so shared links show the page's own title, summary and image.
 * Next replaces (not merges) the layout's openGraph, so siteName is set again here.
 */
export function socialMeta({ title, description, path, image, type = 'website', publishedTime }: PageMeta): Pick<Metadata, 'openGraph' | 'twitter'> {
  const url = `${siteUrl()}${path}`
  const images = image ? [{ url: image, alt: title }] : undefined
  return {
    openGraph: {
      type,
      siteName: 'Nepaxis',
      title,
      description: description || undefined,
      url,
      images,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description: description || undefined, images: image ? [image] : undefined },
  }
}
