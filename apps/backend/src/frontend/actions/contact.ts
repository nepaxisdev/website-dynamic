'use server'

import { headers } from 'next/headers'
import { getClient } from '../lib/payload'
import { verifyTurnstile } from '../lib/turnstile'

export type FormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<string, string>>
  /** What was submitted, so the form can show it again after an error (React resets form fields after an action). */
  values?: Partial<Record<string, string>>
  /** Changes on every response so the form remounts with `values` as its defaults. */
  ts?: number
}

const str = (fd: FormData, k: string, max = 200) => String(fd.get(k) ?? '').trim().slice(0, max)

// Small in-memory throttle per IP (best effort; resets on restart)
const hits = new Map<string, number[]>()
function throttled(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

/** Saves an enquiry to the Payload `contacts` collection. */
export async function submitContact(_prev: FormState, fd: FormData): Promise<FormState> {
  // Honeypot: bots fill every field
  if (str(fd, 'website')) return { status: 'success', message: 'Thanks! We will reply within one working day.' }

  const data = {
    fullName: str(fd, 'fullName', 100),
    company: str(fd, 'company', 100),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 30),
    service: str(fd, 'service', 100),
    message: str(fd, 'message', 4000),
    sourcePage: str(fd, 'sourcePage', 200),
  }

  const errors: FormState['errors'] = {}
  if (data.fullName.length < 2) errors.fullName = 'Please enter your name.'
  // The short "consultation" form has no email field, so only ask for what the visitor can actually fill in.
  if (!data.email && !data.phone) errors.phone = fd.has('email') ? 'Add a phone number or an email so we can reply.' : 'Add a phone or WhatsApp number so we can reply.'
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email.'
  if (data.phone && !/^[0-9+\-\s()]{7,20}$/.test(data.phone)) errors.phone = 'Enter a valid phone number.'
  const values = { ...data, sourcePage: undefined }
  if (Object.keys(errors).length) return { status: 'error', message: 'Please check the highlighted fields.', errors, values, ts: Date.now() }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (throttled(ip)) return { status: 'error', message: 'Too many requests. Please try again in a few minutes.', values, ts: Date.now() }
  if (!(await verifyTurnstile(fd, ip)))
    return { status: 'error', message: 'We could not confirm you are human. Please try again.', values, ts: Date.now() }

  try {
    const payload = await getClient()
    await payload.create({
      collection: 'contacts',
      data: {
        ...data,
        company: data.company || undefined,
        email: data.email || undefined,
        phone: data.phone || undefined,
        service: data.service || undefined,
        message: data.message || undefined,
      },
    })
    return { status: 'success', message: "Thanks! We've got your details and will reply within one working day." }
  } catch (err) {
    console.error('Contact submission failed', err)
    return { status: 'error', message: 'Something went wrong. Please try WhatsApp or email us instead.', values, ts: Date.now() }
  }
}
