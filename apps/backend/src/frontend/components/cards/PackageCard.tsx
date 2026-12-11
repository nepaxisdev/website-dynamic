import type { ReactNode } from 'react'
import { Button, type ButtonVariant } from '../Button'
import { Icon } from '../Icon'
import { Badge } from '../Tag'

export type PackageCardProps = {
  badge: string
  title: string
  description: string
  includes?: string[]
  note?: string
  from?: boolean
  price?: ReactNode
  priceAccent?: boolean
  button: { label: string; href: string; variant: ButtonVariant }
  tall?: boolean
}

/** Starting-point / package card: badge, title, description, optional includes list, price and CTA. */
export function PackageCard({ badge, title, description, includes, note, from, price, priceAccent, button, tall }: PackageCardProps) {
  return (
    <article className={`package-card${tall ? ' package-card--tall' : ''}`}>
      <div className="package-card__top">
        <Badge>{badge}</Badge>
        <h3 className="t-title">{title}</h3>
        <p className="package-card__desc">{description}</p>
      </div>
      <div className="package-card__bottom">
        {includes && includes.length > 0 && (
          <div className="package-card__inc">
            <p className="t-small">Includes</p>
            <ul className="package-card__includes">
              {includes.map((item) => (
                <li key={item}>
                  <Icon name="caret-down-right" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {note && <p className="t-note">{note}</p>}
        {price && (
          <div>
            {from && <p className="package-card__from">From</p>}
            <p className={`package-card__price${priceAccent ? ' c-accent' : ''}`}>{price}</p>
          </div>
        )}
        <Button href={button.href} variant={button.variant} block>
          {button.label}
        </Button>
      </div>
    </article>
  )
}
