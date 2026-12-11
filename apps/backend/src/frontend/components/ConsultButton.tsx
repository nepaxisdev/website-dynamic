'use client'

import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { buttonClass, type ButtonVariant } from './Button'

type Props = { target?: string; service?: string; variant?: ButtonVariant; children: React.ReactNode; className?: string }

const HEADER_OFFSET = 76

/**
 * Scrolls to the enquiry form on the same page (no route change) and preselects the service.
 * A plain anchor, so it still jumps to the form without JavaScript.
 */
export function ConsultButton({ target = 'contact-form', service, variant = 'black', children, className }: Props) {
  return (
    <a
      href={`#${target}`}
      className={buttonClass({ variant, className })}
      onClick={(e) => {
        const section = document.getElementById(target)
        if (!section) return
        e.preventDefault()
        e.stopPropagation()
        const select = section.querySelector<HTMLSelectElement>('select[name="service"]')
        if (select && service && [...select.options].some((o) => o.value === service)) select.value = service
        const smoother = ScrollSmoother.get()
        if (smoother) smoother.scrollTo(section, true, `top ${HEADER_OFFSET}px`)
        else window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET, behavior: 'smooth' })
        history.replaceState(null, '', `#${target}`)
        // Move focus to the first field once the scroll has settled, without a second jump.
        setTimeout(() => section.querySelector<HTMLInputElement>('input[name="fullName"]')?.focus({ preventScroll: true }), 900)
      }}
    >
      <span>{children}</span>
    </a>
  )
}
