import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

export type ButtonVariant = 'primary' | 'white' | 'black' | 'secondary' | 'outline-white' | 'outline-black'

type Common = {
  variant?: ButtonVariant
  icon?: IconName
  iconPosition?: 'start' | 'end'
  block?: boolean
  className?: string
  children: ReactNode
}

type AsLink = Common & { href: string; external?: boolean; download?: boolean } & Omit<ComponentProps<'a'>, 'href' | 'className' | 'children'>
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>

export function buttonClass({ variant = 'primary', block, className }: Pick<Common, 'variant' | 'block' | 'className'>) {
  return ['ui-btn', `ui-btn--${variant}`, block && 'ui-btn--block', className].filter(Boolean).join(' ')
}

/** Pill button from the design system. Renders a Next link, an external anchor, or a button. */
export function Button(props: AsLink | AsButton) {
  const { variant, icon, iconPosition = 'end', block, className, children, ...rest } = props
  const cls = buttonClass({ variant, block, className })
  const moving = icon === 'circle-arrow-right' || icon === 'arrow-right-small'
  const iconEl = icon ? <Icon name={icon} className={`ui-btn__icon${moving ? ' ui-btn__icon--move' : ''}`} /> : null
  const content = (
    <>
      {iconPosition === 'start' && iconEl}
      <span>{children}</span>
      {iconPosition === 'end' && iconEl}
    </>
  )

  if ('href' in rest && rest.href !== undefined) {
    const { href, external, ...a } = rest as AsLink
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href)
    if (isExternal || a.download) {
      return (
        <a href={href} className={cls} {...(isExternal && /^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...a}>
          {content}
        </a>
      )
    }
    return (
      <Link href={href} className={cls} {...a}>
        {content}
      </Link>
    )
  }
  const { type = 'button', ...b } = rest as AsButton
  return (
    <button type={type} className={cls} {...b}>
      {content}
    </button>
  )
}
