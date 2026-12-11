import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'
import { authenticated } from '../access/published'

export const Tags: CollectionConfig = {
  slug: 'tags',
  admin: { useAsTitle: 'name', group: 'Content' },
  access: { read: authenticated },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true, maxLength: 40 },
    slugField({ name: 'slug', useAsSlug: 'name', required: true }),
  ],
}
