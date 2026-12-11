import { previewUrl } from '../utilities/previewUrl'
import { lexicalEditor, EXPERIMENTAL_TableFeature } from '@payloadcms/richtext-lexical'
import { publishedReadAccess } from '../access/published'
import { publishedAtField } from '../fields/publishedAt'
import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    preview: (doc) => previewUrl('articles', doc?.slug),
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', '_status', 'publishedAt', 'updatedAt'],
  },
  access: {
    read: publishedReadAccess,
  },
  defaultSort: '-publishedAt',
  versions: {
    drafts: {
      autosave: {
        interval: 8000, // Time in ms between saves (default is 8000)
      },
    },
    maxPerDoc: 50,
  },

  fields: [
    { name: 'title', type: 'text', maxLength: 65, label: 'Main Heading', required: true },
    { name: 'short_quote', type: 'text', maxLength: 65, label: 'Short Quote', required: true },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    slugField({
      name: 'slug',
      useAsSlug: 'title',
      required: true,
    }),
    {
      name: 'text',
      type: 'richText',
      label: 'Article',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [...rootFeatures, EXPERIMENTAL_TableFeature()],
      }),
      required: true,
    },
    {
      name: 'cover_image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    publishedAtField,
  ],
}
