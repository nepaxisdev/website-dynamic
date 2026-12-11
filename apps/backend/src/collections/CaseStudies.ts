import { previewUrl } from '../utilities/previewUrl'
import { lexicalEditor, EXPERIMENTAL_TableFeature } from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import { publishedReadAccess } from '../access/published'
import { publishedAtField } from '../fields/publishedAt'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  admin: {
    preview: (doc) => previewUrl('case-studies', doc?.slug),
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'caseNumber', '_status', 'publishedAt'],
  },
  access: { read: publishedReadAccess },
  versions: { drafts: { autosave: { interval: 8000 } }, maxPerDoc: 50 },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 120 },
    slugField({ name: 'slug', useAsSlug: 'title', required: true }),
    {
      type: 'row',
      fields: [
        { name: 'caseNumber', type: 'number', required: true, admin: { width: '30%' } },
        { name: 'service', type: 'relationship', relationTo: 'services' },
        { name: 'engagement', type: 'text', admin: { placeholder: 'Custom AI System Build' } },
      ],
    },
    { name: 'subtitle', type: 'textarea', required: true, maxLength: 240 },
    { name: 'cover_image', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'overview',
      type: 'group',
      fields: [
        { name: 'heading', type: 'text' },
        {
          type: 'row',
          fields: [
            { name: 'industry', type: 'text' },
            { name: 'companySize', type: 'text' },
          ],
        },
        { name: 'challenge', type: 'textarea' },
        { name: 'solution', type: 'textarea' },
        {
          name: 'metrics',
          type: 'array',
          maxRows: 4,
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'value', type: 'text', required: true, admin: { placeholder: '84%' } },
                { name: 'note', type: 'text', admin: { placeholder: '(from 14 minutes)' } },
              ],
            },
            { name: 'label', type: 'text', required: true },
          ],
        },
        { name: 'coreSystems', type: 'textarea' },
      ],
    },
    {
      name: 'text',
      type: 'richText',
      label: 'Case study',
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [...rootFeatures, EXPERIMENTAL_TableFeature()],
      }),
    },
    publishedAtField,
  ],
}
