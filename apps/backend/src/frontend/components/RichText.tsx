import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText, LinkJSXConverter, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { Media } from '@/payload-types'
import { MediaImg } from './Img'

const COLLECTION_PATHS: Record<string, string> = {
  articles: '/blog',
  'case-studies': '/case-studies',
  services: '/services',
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    internalDocToHref: ({ linkNode }) => {
      const { relationTo, value } = linkNode.fields.doc ?? {}
      const slug = typeof value === 'object' && value && 'slug' in value ? (value as { slug?: string }).slug : undefined
      return slug && relationTo ? `${COLLECTION_PATHS[relationTo] ?? ''}/${slug}` : '#'
    },
  }),
  upload: ({ node }) => {
    const media = node.value as Media | number
    if (!media || typeof media === 'number' || !media.mimeType?.startsWith('image')) return null
    return (
      <figure className="rich-text__figure">
        <MediaImg media={media} className="rich-text__img" sizes="(min-width: 1200px) 860px, 100vw" />
        {media.alt && <figcaption>{media.alt}</figcaption>}
      </figure>
    )
  },
})

/** Lexical rich text with the design's article styles (see `_richtext.scss`). */
export function RichText({ data, className }: { data: SerializedEditorState | null | undefined; className?: string }) {
  if (!data) return null
  return <LexicalRichText data={data} converters={converters} className={['rich-text', className].filter(Boolean).join(' ')} />
}
