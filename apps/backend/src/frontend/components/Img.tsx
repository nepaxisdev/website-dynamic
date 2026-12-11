import type { Media } from '@/payload-types'
import { mediaSources } from '../lib/media'

type Base = { className?: string; sizes?: string; priority?: boolean; alt?: string }

/**
 * Static design image from /public/images/v2 (webp at full size plus an -800 variant).
 * `name` is the file name without extension.
 */
export function StaticImg({ name, width, height, alt = '', className = 'img-cover', sizes = '100vw', priority }: Base & { name: string; width: number; height: number }) {
  const base = `/images/v2/${name}`
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}.webp`}
      srcSet={`${base}-800.webp 800w, ${base}.webp ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}

/** Payload media with responsive srcset from the generated sizes. */
export function MediaImg({ media, className = 'img-cover', sizes = '100vw', priority, alt }: Base & { media: Media | number | null | undefined }) {
  const src = mediaSources(media)
  if (!src?.src) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src.src}
      srcSet={src.srcSet}
      sizes={sizes}
      width={src.width}
      height={src.height}
      alt={alt ?? src.alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
