'use client'

import { useActionState } from 'react'
import { usePathname } from 'next/navigation'
import { submitContact, type FormState } from '../../actions/contact'
import { Button } from '../Button'
import { SelectField, TextAreaField, TextField } from './Field'
import type { Option } from './Select'

export type ContactFormVariant = 'consultation' | 'technical' | 'full'

type Props = {
  variant?: ContactFormVariant
  services: Option[]
  submitLabel?: string
  defaultService?: string
}

const initial: FormState = { status: 'idle' }

/** Enquiry form (CTA sections + contact page). Saves to Payload via a server action. */
export function ContactForm({ variant = 'consultation', services, submitLabel = 'Book a Free Consultation', defaultService }: Props) {
  const [state, action, pending] = useActionState(submitContact, initial)
  const pathname = usePathname()
  const e = state.errors ?? {}

  if (state.status === 'success') {
    return (
      <div className="form-card" role="status">
        <p className="t-title">Thank you.</p>
        <p className="t-body">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} className="form-card" noValidate>
      <div className="form-card__fields">
        <TextField label="Your Name" name="fullName" autoComplete="name" required error={e.fullName} />
        <TextField label="Company" name="company" autoComplete="organization" error={e.company} />
        {variant !== 'consultation' && <TextField label="Work Email" name="email" type="email" autoComplete="email" error={e.email} />}
        <TextField label="Phone or WhatsApp" name="phone" type="tel" autoComplete="tel" error={e.phone} />
        {variant === 'technical' && <input type="hidden" name="service" value={defaultService ?? ''} />}
        {variant !== 'technical' && (
          <SelectField label="What do you need help with?" name="service" options={services} defaultValue={defaultService ?? ''} />
        )}
        {variant !== 'consultation' && <TextAreaField label="Specifics" name="message" rows={4} error={e.message} />}
        <input type="hidden" name="sourcePage" value={pathname} />
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
          <label>
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      {state.status === 'error' && state.message && (
        <p className="form-card__status" data-state="error" role="alert">
          {state.message}
        </p>
      )}
      <Button type="submit" variant="black" block disabled={pending}>
        {pending ? 'Sending…' : submitLabel}
      </Button>
    </form>
  )
}
