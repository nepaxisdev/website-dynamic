import { NextResponse, type NextRequest } from 'next/server'
import { adminOrigin, hostOf, siteOrigin } from './utilities/hosts'

/** Paths that belong to the admin host. Everything else is the website. */
const ADMIN_PATHS = /^\/(admin|api)(\/|$)/

/**
 * Host-based split of one app across two domains (only when PUBLIC_ADMIN_URL is set):
 * - site host:  /admin…  → 308 to the admin host. /api stays available (forms, media).
 * - admin host: /        → /admin; website pages → 308 to the site host.
 */
export function proxy(req: NextRequest) {
  const admin = adminOrigin()
  if (!admin) return NextResponse.next()

  const host = (req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? '').split(',')[0].trim()
  const { pathname, search } = req.nextUrl

  if (host === hostOf(admin)) {
    if (pathname === '/') return NextResponse.redirect(`${admin}/admin`, 307)
    if (!ADMIN_PATHS.test(pathname)) return NextResponse.redirect(`${siteOrigin()}${pathname}${search}`, 308)
    return NextResponse.next()
  }

  if (/^\/admin(\/|$)/.test(pathname)) return NextResponse.redirect(`${admin}${pathname}${search}`, 308)
  return NextResponse.next()
}

export const config = {
  // Skip build assets and files with an extension (images, fonts, robots.txt, sitemap.xml…)
  matcher: ['/((?!_next/|.*\\.[\\w]+$).*)'],
}
