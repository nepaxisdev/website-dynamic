import { config as dotenvConfig } from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { s3Storage } from '@payloadcms/storage-s3'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'
import { buildConfig } from 'payload'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/BlogCategory'
import { Articles } from './collections/BlogArticle'
import { SEOPages } from './collections/Pages'
import { Tags } from './collections/Tags'
import { Services } from './collections/Services'
import { CaseStudies } from './collections/CaseStudies'
import { Contacts } from './collections/Contact'
import { Documents } from './collections/Documents'
import { SiteSettings } from './global/SiteSetttings'
import { TermsOfService } from './global/TermsOfService'
import { PrivacyPolicy } from './global/PrivacyPolicy'
import { previewUrl } from './utilities/previewUrl'
import { adminOrigin, siteOrigin } from './utilities/hosts'

// Both public origins (site + admin subdomain) may call the API with the login cookie
const origins = [siteOrigin(), adminOrigin()].filter((o): o is string => Boolean(o))

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Load .env from monorepo root
dotenvConfig({ path: path.resolve(dirname, '../../../.env') })

export default buildConfig({
  admin: {
    user: Users.slug,
    timezones: {
      defaultTimezone: 'Asia/Kathmandu',
      supportedTimezones: ({ defaultTimezones }) => [
        ...defaultTimezones,
        { label: 'Kathmandu (NPT +5:45)', value: 'Asia/Kathmandu' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    // Live Preview: the site opens beside the editor and refreshes on every save
    livePreview: {
      url: ({ data, collectionConfig }) => previewUrl(collectionConfig?.slug, data?.slug),
      collections: ['articles', 'case-studies', 'services'],
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },

  ...(adminOrigin() && { serverURL: adminOrigin() }),
  ...((process.env.ENV_MODE === 'prod' || adminOrigin()) && { cors: origins, csrf: origins }),
  collections: [Users, Media, Documents, Categories, Tags, Articles, CaseStudies, Services, Contacts, SEOPages],
  globals: [SiteSettings, PrivacyPolicy, TermsOfService],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures.filter((feature) => {
        return feature.key !== 'relationship'
      }),
    ],
  }),
  secret: process.env.PRIVATE_PAYLOAD_SECRET!,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.PRIVATE_WRITE_DATABASE_URI!,
      // Managed Postgres needs SSL; set PRIVATE_DATABASE_SSL=false for a local database
      ssl: process.env.PRIVATE_DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false },
    },
    readReplicas: [process.env.PRIVATE_DATABASE_URI!],
    push: process.env.ENV_MODE === 'dev' ? true : false,
  }),
  sharp,
  plugins: [
    seoPlugin({
      collections: ['articles', 'case-studies', 'services', 'seo-pages'],
      uploadsCollection: 'media',
      generateTitle: ({ doc, collectionConfig }) => {
        // Check which collection is being processed
        if (collectionConfig?.slug === 'articles') {
          return `${doc?.title || 'Untitled Article'} | Nepaxis`
        }
        if (collectionConfig?.slug === 'seo-pages') {
          return `${doc?.page_title || 'Untitled Page'}`
        }
        return doc?.title ? `${doc.title} | Nepaxis` : 'Nepaxis'
      },
      generateDescription: ({ doc, collectionConfig }) => {
        if (collectionConfig?.slug === 'articles') {
          return doc?.short_quote || ''
        }
        if (collectionConfig?.slug === 'seo-pages') {
          return doc?.page_description || ''
        }
        if (collectionConfig?.slug === 'case-studies') return doc?.subtitle || ''
        if (collectionConfig?.slug === 'services') return doc?.shortDescription || ''
        return ''
      },
      generateImage: ({ doc, collectionConfig }) => {
        if (collectionConfig?.slug === 'articles') {
          return doc?.cover_image || null
        }
        if (collectionConfig?.slug === 'seo-pages') {
          return doc?.og_image || null
        }
        if (collectionConfig?.slug === 'case-studies') return doc?.cover_image || null
        return null
      },
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'keywords',
          type: 'text',
          label: 'Keywords',
        },
        {
          name: 'prevent_indexing',
          label: 'Prevent Indexing',
          type: 'checkbox',
          defaultValue: false,
          required: true,
          admin: {
            position: 'sidebar',
          },
        },
      ],
    }),
    ...(process.env.PRIVATE_DELPLOYMENT_STORAGE === 'vercel'
      ? [
          vercelBlobStorage({
            enabled: true,
            collections: {
              media: true,
              documents: true,
            },
            token: process.env.PRIVATE_BLOB_READ_WRITE_TOKEN,
          }),
        ]
      : process.env.PRIVATE_DELPLOYMENT_STORAGE === 's3'
        ? [
            s3Storage({
              collections: {
                media: { disableLocalStorage: true },
                documents: { disableLocalStorage: true },
              },
              bucket: process.env.PRIVATE_S3_BUCKET_NAME!,
              config: {
                credentials: {
                  accessKeyId: process.env.PRIVATE_S3_ACCESS_KEY_ID!,
                  secretAccessKey: process.env.PRIVATE_S3_SECRET_ACCESS_KEY!,
                },
                region: process.env.PRIVATE_S3_REGION!,
                // Only for S3-compatible hosts (R2, Spaces, MinIO); AWS S3 leaves this unset
                ...(process.env.PRIVATE_S3_ENDPOINT && { endpoint: process.env.PRIVATE_S3_ENDPOINT }),
                forcePathStyle: process.env.PRIVATE_S3_FORCE_PATH_STYLE === 'true',
              },
            }),
          ]
        : []),
  ],
})
