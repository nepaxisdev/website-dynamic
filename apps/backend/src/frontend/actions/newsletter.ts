'use server'

export type NewsletterState = { status: 'idle' | 'success' | 'error'; message?: string }

/** Subscribes an email to the Mailchimp audience (same mechanism as v1). */
export async function subscribe(_prev: NewsletterState, fd: FormData): Promise<NewsletterState> {
  const email = String(fd.get('email') ?? '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'error', message: 'Enter a valid email address.' }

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
    const body = (await res.json().catch(() => ({}))) as { title?: string }
    if (body.title === 'Member Exists') return { status: 'success', message: "You're already subscribed." }
    return { status: 'error', message: 'Could not subscribe this email. Please try another.' }
  } catch {
    return { status: 'error', message: 'Network error. Please try again.' }
  }
}
