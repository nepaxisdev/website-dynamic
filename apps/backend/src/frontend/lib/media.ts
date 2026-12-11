import type { Media } from '@/payload-types'

/** Payload media → src/srcset using the generated webp sizes (mirrors v1 ResponsiveImage). */
export function mediaSources(media: Media | number | null | undefined) {
  if (!media || typeof media === 'number') return null
  const s = media.sizes
  const entries: [string | null | undefined, number | null | undefined][] = [
    [s?.small?.url, s?.small?.width],
    [s?.card?.url, s?.card?.width],
    [s?.tablet?.url, s?.tablet?.width],
    [s?.desktop?.url, s?.desktop?.width],
  ]
  const srcSet = entries
    .filter((e): e is [string, number] => Boolean(e[0] && e[1]))
    .map(([url, w]) => `${url} ${w}w`)
    .join(', ')
  return {
    src: s?.card?.url || media.url || '',
    srcSet: srcSet || undefined,
    width: media.width ?? undefined,
    height: media.height ?? undefined,
    alt: media.alt ?? '',
  }
}

export const asDoc = <T extends object>(v: T | number | null | undefined): T | null =>
  v && typeof v === 'object' ? v : null
