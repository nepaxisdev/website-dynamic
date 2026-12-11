import { getServices } from '../lib/payload'
import { getSite } from '../lib/site'
import { serviceOptions, serviceSummaries } from '../content/services'
import { HOME_CTA } from '../content/home'
import { Button } from './Button'
import { CheckList } from './CheckList'
import { ContactForm, type ContactFormVariant } from './forms/ContactForm'

type Props = {
  heading?: string
  text?: string
  bullets?: string[]
  variant?: ContactFormVariant
  defaultService?: string
  submitLabel?: string
  id?: string
}

/** Green CTA band with enquiry form. Defaults to the home copy. */
export async function CtaSection({ heading = HOME_CTA.heading, text = HOME_CTA.text, bullets = HOME_CTA.bullets, variant = 'consultation', defaultService, submitLabel, id = 'contact-form' }: Props) {
  const [site, services] = await Promise.all([getSite(), getServices()])
  return (
    <section id={id} className="section section--green section--line-top cta" data-theme="light">
      <div className="container cta__inner">
        <div className="cta__copy">
          <div className="stack" style={{ gap: 4 }}>
            <h2 className="h-section" data-reveal="split">
              {heading}
            </h2>
            <p className="t-body-lg cta__text">{text}</p>
          </div>
          <CheckList items={bullets} />
          <Button href={site.whatsappUrl} variant="white" icon="whatsapp" iconPosition="start" className="cta__wa">
            Prefer WhatsApp? Message us
          </Button>
        </div>
        <div className="cta__form" data-reveal="fade">
          <ContactForm variant={variant} services={serviceOptions(serviceSummaries(services))} defaultService={defaultService} submitLabel={submitLabel} />
        </div>
      </div>
    </section>
  )
}
