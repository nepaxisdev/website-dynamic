/** Turnstile is on when both keys are set. Without them (e.g. local dev) forms work without a check. */
export const turnstileEnabled = () => Boolean(process.env.PUBLIC_TURNSTILE_SITE_KEY && process.env.PRIVATE_TURNSTILE_SECRET_KEY)

/** Asks Cloudflare whether the token from the form's Turnstile widget is valid. Tokens are single use. */
export async function verifyTurnstile(fd: FormData, ip?: string): Promise<boolean> {
  if (!turnstileEnabled()) return true
  const token = String(fd.get('cf-turnstile-response') ?? '')
  if (!token) return false
  const body = new URLSearchParams({ secret: process.env.PRIVATE_TURNSTILE_SECRET_KEY!, response: token })
  if (ip && ip !== 'local') body.set('remoteip', ip)
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body, cache: 'no-store' })
    const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] }
    if (!data.success) console.warn('Turnstile rejected a submission', data['error-codes'])
    return Boolean(data.success)
  } catch (err) {
    console.error('Turnstile verification failed', err)
    return false
  }
}
