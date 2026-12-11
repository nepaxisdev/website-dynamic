import { config as dotenvConfig } from 'dotenv'
import path from 'path'
import type { GlobalConfig } from 'payload'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

dotenvConfig({ path: path.resolve(dirname, '../../../.env') })
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: ({ req: { user } }) => {
      return Boolean(user)
    },
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'basic_settings',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              maxLength: 50,
            },
            {
              name: 'tagline',
              type: 'text',
              required: true,
              maxLength: 50,
            },
            {
              name: 'cta_tagline',
              type: 'text',
              required: true,
              maxLength: 60,
              label: 'CTA Tagline',
              defaultValue: '',
            },

            {
              name: 'description',
              type: 'textarea',
              required: true,
              maxLength: 100,
            },

            {
              name: 'contact',
              type: 'group',
              fields: [
                {
                  name: 'address',
                  type: 'group',
                  required: true,
                  fields: [
                    {
                      name: 'address_line_1',
                      type: 'text',
                    },
                    {
                      name: 'address_line_2',
                      type: 'text',
                    },
                    {
                      name: 'address_line_3',
                      type: 'text',
                    },
                    {
                      name: 'map_link',
                      type: 'text',
                    },
                  ],
                },

                {
                  name: 'contact_email',
                  type: 'email',
                  required: true,
                },
                {
                  name: 'phone_number_1',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'phone_number_2',
                  type: 'text',
                },
                {
                  name: 'career_email',
                  type: 'email',
                },
                {
                  name: 'support_email',
                  type: 'email',
                },
              ],
            },
          ],
        },
        {
          name: 'offices',
          label: 'Offices & Contact',
          fields: [
            { name: 'general_email', type: 'email', admin: { description: 'Footer "Business" email.' } },
            { name: 'whatsapp_number', type: 'text', admin: { description: 'International format, digits only, e.g. 971561448979.' } },
            { name: 'booking_url', type: 'text', admin: { description: 'Link for "Book a free 15-min call". Falls back to the contact page.' } },
            {
              name: 'locations',
              type: 'array',
              maxRows: 4,
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'email', type: 'email' },
                { name: 'phone', type: 'text' },
                { name: 'address', type: 'textarea' },
              ],
            },
            {
              name: 'brochures',
              type: 'group',
              fields: [
                { name: 'brief', type: 'upload', relationTo: 'documents' },
                { name: 'extensive', type: 'upload', relationTo: 'documents' },
              ],
            },
          ],
        },
        {
          name: 'page_seo',
          fields: [
            {
              name: 'site_name',
              type: 'text',
              maxLength: 100,
            },
            {
              name: 'title_suffix',
              type: 'text',
              maxLength: 20,
            },
            {
              name: 'default_title',
              type: 'text',
              maxLength: 60,
            },
            {
              name: 'default_keywords',
              type: 'text',
              required: true,
            },
            {
              name: 'default_og_image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
            {
              type: 'group',
              name: 'analytics',
              fields: [
                {
                  name: 'google_tags_scripts',
                  type: 'text',
                },
                {
                  name: 'google_tags_key',
                  type: 'text',
                  maxLength: 40,
                },
                {
                  name: 'ahref_id',
                  type: 'text',
                  maxLength: 40,
                },
              ],
            },
          ],
        },
        {
          name: 'social_media',
          fields: [
            {
              name: 'facebook',
              type: 'text',
            },
            {
              name: 'instagram',
              type: 'text',
            },
            {
              name: 'linkedin',
              type: 'text',
            },
            {
              name: 'x',
              type: 'text',
            },
            {
              name: 'whatsapp',
              type: 'text',
            },
            {
              name: 'tiktok',
              type: 'text',
            },
            {
              name: 'youtube',
              type: 'text',
            },
            {
              name: 'pinterest',
              type: 'text',
            },
            {
              name: 'threads',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
}
