import { cookieDomain } from '../utilities/hosts'
import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: 'Base',
  },

  auth: {
    useAPIKey: true,
    // Shared across nepaxis.com and admin.nepaxis.com so Live Preview sees the editor's login
    ...(cookieDomain() && { cookies: { domain: cookieDomain() } }),
  },
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}
