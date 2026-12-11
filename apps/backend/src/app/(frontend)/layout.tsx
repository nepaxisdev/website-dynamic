import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { draftMode } from 'next/headers'
import '@fontsource-variable/epilogue/wght.css'
import '@/frontend/styles/main.scss'
import { Footer } from '@/frontend/components/Footer'
import { Header } from '@/frontend/components/Header'
import { Motion } from '@/frontend/components/Motion'
import { PreviewBar } from '@/frontend/components/PreviewBar'
import { TurnstileProvider } from '@/frontend/components/forms/Turnstile'
import { turnstileEnabled } from '@/frontend/lib/turnstile'
import { siteUrl } from '@/frontend/lib/format'
import { adminOrigin } from '@/utilities/hosts'
import { NAV_LINKS, getSite } from '@/frontend/lib/site'

const generalSans = localFont({
  src: './fonts/GeneralSans-Variable.woff2',
  weight: '200 700',
  variable: '--font-general-sans',
  display: 'swap',
})

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  const seo = site.seo
  const title = seo?.default_title || 'Nepaxis | Dubai for you. Nepal for the build.'
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s${seo?.title_suffix || ' | Nepaxis'}` },
    description:
      "Dubai-based software, app and AI partner with an in-house engineering team in Kathmandu. Agency-level quality at a fair price.",
    keywords: seo?.default_keywords || undefined,
    openGraph: { type: 'website', siteName: seo?.site_name || 'Nepaxis' },
    twitter: { card: 'summary_large_image' },
  }
}

export const viewport: Viewport = { themeColor: '#151515' }

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite()
  const { isEnabled: preview } = await draftMode()
  return (
    <html lang="en" className={generalSans.variable}>
      <body>
        <TurnstileProvider siteKey={turnstileEnabled() ? process.env.PUBLIC_TURNSTILE_SITE_KEY : undefined}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header
          links={NAV_LINKS}
          whatsappUrl={site.whatsappUrl}
          socials={site.socials}
          generalEmail={site.generalEmail}
          careerEmail={site.careerEmail}
          supportEmail={site.supportEmail}
          offices={site.offices}
        />
        <Motion>
          <main id="main" className="page-offset">
            {children}
          </main>
          <Footer site={site} />
        </Motion>
        {preview && <PreviewBar serverURL={adminOrigin() ?? siteUrl()} />}
        </TurnstileProvider>
      </body>
    </html>
  )
}
