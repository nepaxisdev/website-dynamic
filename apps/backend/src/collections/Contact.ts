import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'
import { authenticated } from '../access/published'

/** Sends a notification email for new submissions when an email adapter and recipient are configured. */
const notifyTeam: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  const to = process.env.PRIVATE_CONTACT_NOTIFY_EMAIL
  if (operation !== 'create' || !to || !req.payload.email) return doc
  try {
    await req.payload.sendEmail({
      to,
      subject: `New enquiry from ${doc.fullName}`,
      text: [
        `Name: ${doc.fullName}`,
        `Company: ${doc.company ?? '-'}`,
        `Email: ${doc.email ?? '-'}`,
        `Phone: ${doc.phone ?? '-'}`,
        `Service: ${doc.service ?? '-'}`,
        `Page: ${doc.sourcePage ?? '-'}`,
        '',
        doc.message ?? '',
      ].join('\n'),
    })
  } catch (err) {
    req.payload.logger.error({ err }, 'Contact notification failed')
  }
  return doc
}

export const Contacts: CollectionConfig = {
  slug: 'contacts',
  admin: {
    useAsTitle: 'fullName',
    group: 'Leads',
    defaultColumns: ['fullName', 'company', 'email', 'phone', 'status', 'createdAt'],
  },
  access: {
    // Only the site's forms create enquiries (server action via the Local API, which skips access
    // checks after its own validation, spam trap, rate limit and Turnstile). Blocks direct posts to /api/contacts.
    create: authenticated,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: { afterChange: [notifyTeam] },
  fields: [
    { name: 'fullName', type: 'text', required: true, maxLength: 100 },
    { name: 'company', type: 'text', maxLength: 100 },
    {
      type: 'row',
      fields: [
        {
          name: 'email',
          type: 'email',
          validate: (val: unknown, { siblingData }: { siblingData: Record<string, unknown> }) =>
            val || siblingData?.phone ? true : 'Enter an email or a phone number',
        },
        {
          name: 'phone',
          type: 'text',
          validate: (val: unknown) =>
            !val || /^[0-9+\-\s()]{7,20}$/.test(String(val)) ? true : 'Enter a valid phone number',
        },
      ],
    },
    { name: 'service', type: 'text', maxLength: 100 },
    { name: 'message', type: 'textarea', maxLength: 4000 },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: ['new', 'contacted', 'closed'].map((v) => ({ label: v, value: v })),
      admin: { position: 'sidebar' },
    },
    { name: 'sourcePage', type: 'text', admin: { position: 'sidebar', readOnly: true } },
  ],
  timestamps: true,
}
