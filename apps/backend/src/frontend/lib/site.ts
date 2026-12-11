import { cache } from 'react'
import { getSiteSettings } from './payload'
import { asDoc } from './media'
import type { Document } from '@/payload-types'

export type Office = { name: string; email?: string; phone?: string; address?: string }
export type SocialKey = 'linkedin' | 'x' | 'facebook' | 'whatsapp' | 'instagram' | 'youtube'

/** Values from the Figma design, used when Site Settings leaves a field empty. */
const DEFAULTS = {
  name: 'Nepaxis',
  generalEmail: 'hi@nepaxis.com',
  careerEmail: 'hr@nepaxis.com',
  supportEmail: 'support@nepaxis.com',
  whatsapp: '971561448979',
  offices: [
    {
      name: 'Dubai',
      email: 'business@nepaxis.com',
      phone: '+971 56 144 8979',
      address: 'RAG Global Business Hub.\nAl Qusais 2, 102-36\nDubai, United Arab Emirates',
    },
    {
      name: 'Nepal',
      email: 'engineering@nepaxis.com',
      phone: '+977 9810101010',
      address: 'Baneshwor Complex,\nBaneshwor, Kathmandu 24\nBagmati Province, Nepal',
    },
  ] as Office[],
}

export const getSite = cache(async () => {
  const s = await getSiteSettings()
  const basic = s?.basic_settings
  const contact = basic?.contact
  const off = s?.offices
  const social = s?.social_media
  const whatsapp = (off?.whatsapp_number || DEFAULTS.whatsapp).replace(/\D/g, '')

  const socials: Partial<Record<SocialKey, string>> = {}
  ;(['linkedin', 'x', 'facebook', 'whatsapp', 'instagram', 'youtube'] as const).forEach((k) => {
    const v = social?.[k]
    if (v) socials[k] = v
  })
  if (!socials.whatsapp) socials.whatsapp = `https://wa.me/${whatsapp}`

  const offices: Office[] = off?.locations?.length
    ? off.locations.map((l) => ({
        name: l.name,
        email: l.email ?? undefined,
        phone: l.phone ?? undefined,
        address: l.address ?? undefined,
      }))
    : DEFAULTS.offices

  const doc = (d: unknown) => asDoc<Document>(d as Document | number | null)?.url ?? null

  return {
    name: basic?.name || DEFAULTS.name,
    generalEmail: off?.general_email || contact?.contact_email || DEFAULTS.generalEmail,
    careerEmail: contact?.career_email || DEFAULTS.careerEmail,
    supportEmail: contact?.support_email || DEFAULTS.supportEmail,
    whatsappUrl: `https://wa.me/${whatsapp}`,
    bookingUrl: off?.booking_url || '/contact',
    offices,
    socials,
    brochures: { brief: doc(off?.brochures?.brief), extensive: doc(off?.brochures?.extensive) },
    seo: s?.page_seo ?? null,
  }
})

export type Site = Awaited<ReturnType<typeof getSite>>

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Our Works' },
  { href: '/#approach', label: 'Our Approach' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
] as const
