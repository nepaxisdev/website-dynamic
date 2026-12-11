'use client'

import { useActionState } from 'react'
import { usePathname } from 'next/navigation'
import { submitContact, type FormState } from '../../actions/contact'
import { Button } from '../Button'
import { SelectField, TextAreaField, TextField } from './Field'
import type { Option } from './Select'
import { Turnstile } from './Turnstile'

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
  const v = state.values ?? {}
  // Make sure the page's own service is always selectable, even if its title differs from the list.
  const options = defaultService && !services.some((o) => o.value === defaultService) ? [{ value: defaultService, label: defaultService }, ...services] : services

  if (state.status === 'success') {
    return (
      <div className="form-card" role="status">
        <p className="t-title">Thank you.</p>
        <p className="t-body">{state.message}</p>
      </div>
    )
  }

  return (
    <form key={state.ts ?? 0} action={action} className="form-card" noValidate>
      <div className="form-card__fields">
        <TextField label="Your Name" name="fullName" defaultValue={v.fullName} autoComplete="name" required error={e.fullName} />
        <TextField label="Company" name="company" defaultValue={v.company} autoComplete="organization" error={e.company} />
        {variant !== 'consultation' && <TextField label="Work Email" name="email" defaultValue={v.email} type="email" autoComplete="email" error={e.email} />}
        <TextField label="Phone or WhatsApp" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" error={e.phone} />
        <SelectField label={variant === 'technical' ? 'Service' : 'What do you need help with?'} name="service" options={options} defaultValue={v.service ?? defaultService ?? ''} />
        {variant !== 'consultation' && <TextAreaField label="Specifics" name="message" defaultValue={v.message} rows={4} error={e.message} />}
        <input type="hidden" name="sourcePage" value={pathname} />
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
          <label>
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      <Turnstile />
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
