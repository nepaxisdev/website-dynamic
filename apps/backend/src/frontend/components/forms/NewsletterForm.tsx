'use client'

import { useActionState } from 'react'
import { subscribe, type NewsletterState } from '../../actions/newsletter'
import { Button } from '../Button'
import { Icon } from '../Icon'
import { Turnstile } from './Turnstile'

const initial: NewsletterState = { status: 'idle' }

/** `inline`: footer field with "Done ↵". `card`: green sidebar card with a full-width button. */
export function NewsletterForm({ variant = 'inline' }: { variant?: 'inline' | 'card' }) {
  const [state, action, pending] = useActionState(subscribe, initial)
  const id = `nl-${variant}`

  return (
    <form action={action} className={`newsletter newsletter--${variant}`}>
      <div className={`inline-email${variant === 'card' ? ' inline-email--white' : ''}`}>
        <label htmlFor={id} className="sr-only">
          Email
        </label>
        <input id={id} type="email" name="email" placeholder="Email" autoComplete="email" required disabled={state.status === 'success'} />
        <button type="submit" className="inline-email__submit" disabled={pending}>
          Done <Icon name="corner-down-left" />
        </button>
      </div>
      <Turnstile resetKey={state.ts} />
      {variant === 'card' && (
        <Button type="submit" variant="black" block disabled={pending}>
          {pending ? 'Subscribing…' : 'Subscribe now'}
        </Button>
      )}
      <p className="newsletter__status" role="status" data-state={state.status}>
        {state.message}
      </p>
    </form>
  )
}
