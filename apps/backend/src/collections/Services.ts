import { previewUrl } from '../utilities/previewUrl'
import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import { authenticated } from '../access/published'

export const SERVICE_ILLUSTRATIONS = ['ai', 'web', 'mobile', 'software', 'cloud', 'marketing'] as const

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    preview: (doc) => previewUrl('services', doc?.slug),
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'order', 'updatedAt'],
  },
  access: { read: authenticated },
  defaultSort: 'order',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, maxLength: 60 },
        { name: 'order', type: 'number', defaultValue: 0, admin: { width: '20%' } },
      ],
    },
    slugField({ name: 'slug', useAsSlug: 'title', required: true }),
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
      maxLength: 140,
      admin: { description: 'Shown on service cards.' },
    },
    {
      name: 'illustration',
      type: 'select',
      required: true,
      defaultValue: 'ai',
      options: SERVICE_ILLUSTRATIONS.map((v) => ({ label: v, value: v })),
      admin: { description: 'Built-in artwork used on cards and the page hero.' },
    },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Overrides the built-in artwork.' } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            { name: 'heroTitle', type: 'text', admin: { description: 'Defaults to the title.' } },
            { name: 'heroDescription', type: 'textarea', required: true, maxLength: 280 },
          ],
        },
        {
          label: 'Deliverables',
          fields: [
            {
              name: 'deliverables',
              type: 'array',
              labels: { singular: 'Deliverable', plural: 'Deliverables' },
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
                { name: 'keyDeliverable', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Process',
          fields: [
            { name: 'stepsHeading', type: 'text', defaultValue: 'From Bottleneck to Production in 4 Steps' },
            {
              name: 'steps',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'unit', type: 'text', required: true, admin: { placeholder: 'DAYS' } },
                    { name: 'value', type: 'text', required: true, admin: { placeholder: '5-10' } },
                  ],
                },
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Packages',
          fields: [
            { name: 'packagesHeading', type: 'text', defaultValue: 'Pre-Built Packages for Easy Start' },
            {
              name: 'packages',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'badge', type: 'text', required: true },
                    { name: 'highlighted', type: 'checkbox', defaultValue: false },
                  ],
                },
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
                { name: 'includes', type: 'array', fields: [{ name: 'item', type: 'text', required: true }] },
                { name: 'billingNote', type: 'text' },
                { name: 'buttonLabel', type: 'text', defaultValue: 'Book a Free call' },
              ],
            },
          ],
        },
        {
          label: 'FAQ',
          fields: [
            {
              name: 'faqs',
              type: 'array',
              fields: [
                { name: 'question', type: 'text', required: true },
                { name: 'answer', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Call to action',
          fields: [
            {
              name: 'cta',
              type: 'group',
              fields: [
                { name: 'heading', type: 'text' },
                { name: 'text', type: 'textarea' },
                { name: 'bullets', type: 'array', fields: [{ name: 'item', type: 'text', required: true }] },
              ],
            },
          ],
        },
      ],
    },
  ],
}
