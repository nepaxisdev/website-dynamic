import { Button } from '../Button'
import { MediaImg, StaticImg } from '../Img'
import type { ServiceSummary } from '../../content/services'

export function ServiceCard({ service, headingLevel: H = 'h3' }: { service: ServiceSummary; headingLevel?: 'h2' | 'h3' }) {
  return (
    <article className="service-card" data-reveal="fade">
      <div className="service-card__bg">
        {service.image ? (
          <MediaImg media={service.image} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
        ) : (
          <StaticImg name={`service-${service.illustration}`} width={1024} height={768} sizes="(min-width: 768px) 50vw, 100vw" />
        )}
      </div>
      <H className="service-card__title t-title-lg">{service.title}</H>
      <p className="service-card__desc">{service.shortDescription}</p>
      <Button href={`/services/${service.slug}`} variant="secondary" icon="circle-arrow-right" aria-label={`Learn more about ${service.title}`}>
        Learn More
      </Button>
    </article>
  )
}
