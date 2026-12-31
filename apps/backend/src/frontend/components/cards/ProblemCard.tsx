import Link from 'next/link'
import { Icon } from '../Icon'

type Props = { title: string; description?: string; fix?: string; link?: { label: string; href: string } }

/** Problem on white, answer on green, joined by an arrow. */
export function ProblemCard({ title, description, fix, link }: Props) {
  const external = link && /^https?:/.test(link.href)
  return (
    <article className={`pain__card${fix ? '' : ' pain__card--short'}`}>
      <div className="pain__problem">
        <h3 className="t-title">{title}</h3>
        {description && <p className="t-small">{description}</p>}
      </div>
      <div className="pain__fix">
        <Icon name="square-arrow-down" className="pain__arrow" />
        {fix && <p>{fix}</p>}
        {link && (
          <Link href={link.href} className="pain__link" {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
            {link.label}
          </Link>
        )}
      </div>
    </article>
  )
}
