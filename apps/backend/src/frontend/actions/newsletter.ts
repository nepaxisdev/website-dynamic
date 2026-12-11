'use server'

import { headers } from 'next/headers'
import { verifyTurnstile } from '../lib/turnstile'

export type NewsletterState = { status: 'idle' | 'success' | 'error'; message?: string; ts?: number }

/** Subscribes an email to the Mailchimp audience (same mechanism as v1). */
export async function subscribe(_prev: NewsletterState, fd: FormData): Promise<NewsletterState> {
  const email = String(fd.get('email') ?? '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Enter a valid email address.' }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim()
  if (!(await verifyTurnstile(fd, ip))) return { status: 'error', message: 'We could not confirm you are human. Please try again.', ts: Date.now() }

  const apiKey = process.env.PRIVATE_MAILCHIMP_API_KEY
  const audienceId = process.env.PRIVATE_AUDIENCE_KEY
  if (!apiKey || !audienceId) {
    console.error('Mailchimp is not configured (PRIVATE_MAILCHIMP_API_KEY / PRIVATE_AUDIENCE_KEY)')
    return { status: 'error', message: 'Subscriptions are unavailable right now.' }
  }
  const dc = apiKey.split('-')[1]

  try {
    const res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${audienceId}/members`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`apikey:${apiKey}`).toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email_address: email, status: 'subscribed' }),
      cache: 'no-store',
    })
    if (res.ok) return { status: 'success', message: "You're subscribed. Thanks!" }
    const body = (await res.json().catch(() => ({}))) as { title?: string; detail?: string }
    if (body.title === 'Member Exists') return { status: 'success', message: "You're already subscribed." }
    // Keep Mailchimp's reason in the server log; visitors get a short message.
    console.error(`Mailchimp subscribe failed: ${res.status} ${body.title ?? ''} - ${body.detail ?? ''}`)
    if (res.status === 401 || res.status === 403 || res.status === 404)
      return { status: 'error', message: 'Subscriptions are unavailable right now.', ts: Date.now() }
    return { status: 'error', message: 'Could not subscribe this email. Please try another.', ts: Date.now() }
  } catch {
    return { status: 'error', message: 'Network error. Please try again.', ts: Date.now() }
  }
}
