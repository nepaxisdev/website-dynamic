import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icon } from './Icon'

export type TagVariant = 'grey' | 'green' | 'green-plain' | 'outline' | 'white'

type Props = { variant?: TagVariant; large?: boolean; href?: string; className?: string; children: ReactNode }

/** Static tag ("Button/Secondary" in Figma): category, date, case study number, etc. */
export function Tag({ variant = 'grey', large, href, className, children }: Props) {
  const cls = ['tag', variant !== 'grey' && `tag--${variant}`, large && 'tag--lg', className].filter(Boolean).join(' ')
  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <span className={cls}>{children}</span>
  )
}

/** Filter chip: a link that toggles a filter. Active chips show a close icon. */
export function Chip({ href, active, removable = true, children }: { href: string; active?: boolean; removable?: boolean; children: ReactNode }) {
  return (
    <Link href={href} className="chip" aria-current={active ? 'true' : undefined}
      data-removable={active && removable ? 'true' : undefined} scroll={false}>
      <span>{children}</span>
      {active && removable && <Icon name="close-small" className="chip__close" />}
    </Link>
  )
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>
}
