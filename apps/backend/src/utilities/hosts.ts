/**
 * Public origins of the app. One Next app serves both:
 * - PUBLIC_SITE_URL  (e.g. https://nepaxis.com)        → the website
 * - PUBLIC_ADMIN_URL (e.g. https://admin.nepaxis.com)  → Payload admin + REST/GraphQL API
 * Leave PUBLIC_ADMIN_URL unset to serve everything from one host (local dev, Vercel previews).
 */
/** Normalise an env value to an origin: adds https:// when the scheme is missing, drops paths, ignores junk. */
const toOrigin = (u?: string) => {
  const v = u?.trim()
  if (!v) return undefined
  try {
    return new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`).origin
  } catch {
    return undefined
  }
}

export function siteOrigin() {
  const vercel = process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL
  return toOrigin(process.env.PUBLIC_SITE_URL) || toOrigin(process.env.PUBLIC_CLIENT_URL) || toOrigin(vercel) || 'http://localhost:3000'
}

/** Admin origin, or undefined when admin and site share one host. */
export function adminOrigin() {
  const admin = toOrigin(process.env.PUBLIC_ADMIN_URL)
  return admin && admin !== siteOrigin() ? admin : undefined
}

export const hostOf = (origin?: string) => {
  try {
    return origin ? new URL(origin).host : undefined
  } catch {
    return undefined
  }
}

/**
 * Domain for the Payload login cookie, so an editor signed in on admin.example.com is also recognised on
 * example.com (needed for Live Preview / draft mode). PRIVATE_COOKIE_DOMAIN overrides the guess.
 */
export function cookieDomain() {
  if (process.env.PRIVATE_COOKIE_DOMAIN) return process.env.PRIVATE_COOKIE_DOMAIN
  const admin = adminOrigin()
  if (!admin) return undefined
  const site = new URL(siteOrigin()).hostname
  const adminHost = new URL(admin).hostname
  if (site === 'localhost') return undefined
  const siteBase = site.replace(/^www\./, '')
  return adminHost.endsWith(`.${siteBase}`) ? siteBase : undefined
}
