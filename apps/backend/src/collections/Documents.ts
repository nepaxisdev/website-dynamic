import type { CollectionConfig } from 'payload'

/** Downloadable files such as brochures (PDF). */
export const Documents: CollectionConfig = {
  slug: 'documents',
  admin: { group: 'Base' },
  access: { read: () => true },
  upload: {
    disableLocalStorage: Boolean(process.env.PRIVATE_DELPLOYMENT_STORAGE),
    mimeTypes: ['application/pdf'],
  },
  fields: [{ name: 'title', type: 'text', required: true }],
}
