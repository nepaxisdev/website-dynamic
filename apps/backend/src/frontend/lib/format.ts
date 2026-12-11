import { siteOrigin } from '@/utilities/hosts'
const dateFmt = new Intl.DateTimeFormat('en-US', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Dubai' })

export const formatDate = (iso?: string | null) => (iso ? dateFmt.format(new Date(iso)) : '')

/** Public origin of the site (see utilities/hosts). */
export const siteUrl = () => siteOrigin()

/** Build a query string from a base and overrides, dropping empty values. */
export function withParams(base: Record<string, string | string[] | undefined>, overrides: Record<string, string | string[] | undefined | null>) {
  const params = new URLSearchParams()
  const merged = { ...base, ...overrides }
  for (const [k, v] of Object.entries(merged)) {
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) continue
    params.set(k, Array.isArray(v) ? v.join(',') : v)
  }
  const s = params.toString()
  return s ? `?${s}` : ''
}

export const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)
