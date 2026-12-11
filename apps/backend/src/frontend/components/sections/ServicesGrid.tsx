import type { ServiceSummary } from '../../content/services'
import { ServiceCard } from '../cards/ServiceCard'

/** Two-column grid of service cards (home + services page). */
export function ServicesGrid({ services, headingLevel }: { services: ServiceSummary[]; headingLevel?: 'h2' | 'h3' }) {
  return (
    <div className="grid grid--2 grid--rows">
      {services.map((s) => (
        <ServiceCard key={s.slug} service={s} headingLevel={headingLevel} />
      ))}
    </div>
  )
}
