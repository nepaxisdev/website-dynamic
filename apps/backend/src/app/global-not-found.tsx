import type { Metadata } from 'next'
import localFont from 'next/font/local'
import '@fontsource-variable/epilogue/wght.css'
import '@/frontend/styles/main.scss'
import NotFound from './(frontend)/not-found'

const generalSans = localFont({
  src: './(frontend)/fonts/GeneralSans-Variable.woff2',
  weight: '200 700',
  variable: '--font-general-sans',
  display: 'swap',
})

export const metadata: Metadata = { title: 'Page not found | Nepaxis' }

export default function GlobalNotFound() {
  return (
    <html lang="en" className={generalSans.variable}>
      <body>
        <main id="main">
          <NotFound />
        </main>
      </body>
    </html>
  )
}
