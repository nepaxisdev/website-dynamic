import type { Media, Service } from '@/payload-types'

export type Illustration = Service['illustration']

export type ServiceSummary = {
  title: string
  slug: string
  shortDescription: string
  illustration: Illustration
  image?: Media | number | null
}

/** Design copy for the six services. Used as fallback and by the seed script. */
export const SERVICE_FALLBACKS: ServiceSummary[] = [
  { title: 'AI & Automation', slug: 'ai-automation', illustration: 'ai', shortDescription: 'Chatbots, smart workflows, and AI tools that take repetitive work off your team' },
  { title: 'Web Development', slug: 'web-development', illustration: 'web', shortDescription: 'Fast, modern websites and web apps that turn visitors into customers' },
  { title: 'Mobile App Development', slug: 'mobile-app-development', illustration: 'mobile', shortDescription: 'iOS and Android apps, from first idea to App Store launch.' },
  { title: 'Custom Software', slug: 'custom-software', illustration: 'software', shortDescription: 'Software built around how your business actually works.' },
  { title: 'Cloud and DevOps', slug: 'cloud-devops', illustration: 'cloud', shortDescription: 'AWS setup, migration and support that keeps your systems running.' },
  { title: 'Digital Marketing', slug: 'digital-marketing', illustration: 'marketing', shortDescription: 'SEO, social media and campaigns that bring in the right clients.' },
]

export const toSummary = (s: Service): ServiceSummary => ({
  title: s.title,
  slug: s.slug,
  shortDescription: s.shortDescription,
  illustration: s.illustration,
  image: s.image,
})

/** Services from the CMS, or the design copy when none exist yet. */
export const serviceSummaries = (services: Service[]) => (services.length ? services.map(toSummary) : SERVICE_FALLBACKS)

/**
 * Turns the "service:<slug>" and "booking" targets used in page copy into real links.
 * WhatsApp Automation falls back to AI & Automation until its page exists in the CMS.
 */
export function resolveHref(href: string, services: ServiceSummary[], bookingUrl = '/contact') {
  if (href === 'booking') return bookingUrl
  if (!href.startsWith('service:')) return href
  const slug = href.slice('service:'.length)
  if (services.some((s) => s.slug === slug)) return `/services/${slug}`
  return slug === 'whatsapp-automation' ? '/services/ai-automation' : '/services'
}

export const serviceOptions = (services: ServiceSummary[]) => [
  ...services.map((s) => ({ value: s.title, label: s.title })),
  { value: 'Not sure yet', label: 'Not sure yet' },
]

/** Full AI & Automation page content from the Figma design (seed data). */
export const AI_SERVICE_DETAIL = {
  heroTitle: 'AI / Automations',
  heroDescription:
    'We design, build, and deploy production-grade AI agents and API automations that cut repetitive operational workload by 40–70%, without breaking your existing tech stack.',
  deliverables: [
    { title: 'Internal AI Agents & Copilots', description: 'Custom assistants trained on your SOPs, docs, and internal databases.', keyDeliverable: 'Private Slack/Teams or web interface' },
    { title: 'End-to-End Pipeline Automation', description: 'Multi-step API integrations connecting your CRM, ERP, billing, and communication tools with automated error handling.', keyDeliverable: 'Production workflow architecture' },
    { title: 'Intelligent Document Processing', description: 'Automated extraction, validation, and structured database entry from PDFs, invoices, contracts, and intake forms.', keyDeliverable: 'Structured data pipeline' },
    { title: 'Automated Lead & Support Triage', description: 'Systems that qualify inbound leads, enrich company data, draft responses, and route complex cases to humans.', keyDeliverable: 'Sub-60-second response workflow' },
    { title: 'Guardrails, Eval & Monitoring', description: 'Hallucination checks, fallback logic, token-cost limits, and live logging dashboards for production reliability.', keyDeliverable: 'Observability and alert dashboard' },
    { title: 'Team Handover & Documentation', description: 'System architecture maps, prompt libraries, and walkthroughs so your team retains full operational control.', keyDeliverable: 'Complete technical runbook' },
  ],
  stepsHeading: 'From Bottleneck to Production in 4 Steps',
  steps: [
    { unit: 'DAYS', value: '5-10', title: 'Workflow & ROI Audit', description: 'We map current manual processes, identify high-ROI automation targets, and define security boundaries.' },
    { unit: 'DAYS', value: '5-10', title: 'Architecture & Blueprint', description: 'You approve the data flow diagram, tool stack, fallback rules, and fixed milestone timeline before development starts.' },
    { unit: 'WEEKS', value: '2-4', title: 'Build, Integrate & Test', description: 'We build workflows in a staging environment, run edge-case stress tests, and validate accuracy against historical data.' },
    { unit: 'WEEKS', value: '4+', title: 'Deployment & Handover', description: 'Live production launch, team training, documentation transfer, and 30 days of active monitoring and tuning.' },
  ],
  packagesHeading: 'Pre-Built Packages for Easy Start',
  packages: [
    { badge: '2–3 Weeks', title: 'Single Workflow Sprint', description: 'For automating one high-impact bottleneck fast.', includes: ['One Production Workflow', 'Testing & Documentation', '14-day warranty', 'System Audit'], billingNote: 'Fixed project price billing.', highlighted: false },
    { badge: '4–8 Weeks', title: 'Custom AI System Build', description: 'For multi-department automations, custom assistants, or deep API integrations.', includes: ['Full architecture', 'Custom code or agents', 'Eval dashboard', 'Team training', '30-day warranty'], billingNote: 'Milestone-based fixed scope billing', highlighted: false },
    { badge: 'Monthly', title: 'Ongoing AI & Ops Retainer', description: 'Teams continuously automating new workflows and optimizing model costs.', includes: ['Full architecture', 'Custom code or agents', 'Eval dashboard', 'Team training', '30-day warranty'], billingNote: 'Fixed monthly capacity', highlighted: false },
    { badge: 'Custom Timeline', title: 'Tailored Solution', description: "Build a custom plan fit to your company's needs and potential.", includes: ['Full System Audits', 'Full scope research', 'Purpose built systems', 'Eval dashboard', 'Team training'], billingNote: 'Custom Billing', highlighted: true },
  ],
  faqs: [
    { question: 'Is our company data used to train public AI models?', answer: 'No. We use enterprise API tiers and private deployments that do not train on your data, and we sign an NDA and data processing terms before we touch anything sensitive.' },
    { question: 'Who owns the workflows, prompts, and code once built?', answer: 'You do. Upon final payment, 100% of custom code, workflow configurations, and prompt libraries belong to your organization and run in your own accounts.' },
    { question: 'Are third-party API and hosting costs included in your fee?', answer: 'No. Model, API and hosting usage is billed directly to your accounts at cost, so you always see exactly what you pay. We estimate these costs up front and set usage limits.' },
    { question: 'What happens if a model hallucinates or an API goes down?', answer: 'Every workflow ships with validation checks, fallback rules and human hand-off for low-confidence cases, plus alerts and retries when a third-party service fails.' },
    { question: 'What do you need from our team to get started?', answer: 'One process owner for a short discovery call, read access to the tools involved, and a few real examples of the work. We handle the rest.' },
  ],
  cta: {
    heading: 'Ready to Automate Your Highest-Friction Workflow?',
    text: 'Book a 30-minute technical discovery call. We map one manual process on the call and assess whether automation makes financial sense.',
    bullets: ['Bottleneck and ROI feasibility check', 'Recommended tech stack and architecture approach', 'Ballpark timeline and fixed-scope estimate'],
  },
}

export type ServiceDetail = ServiceSummary & {
  id?: number
  heroTitle: string
  heroDescription: string
  deliverables: { title: string; description: string; keyDeliverable?: string | null }[]
  stepsHeading: string
  steps: { unit: string; value: string; title: string; description: string }[]
  packagesHeading: string
  packages: { badge: string; title: string; description: string; includes: string[]; billingNote?: string | null; highlighted?: boolean | null; buttonLabel?: string | null }[]
  faqs: { question: string; answer: string }[]
  cta: { heading?: string | null; text?: string | null; bullets: string[] }
}

/** Normalises a CMS service (or design fallback) into what the detail page renders. */
export function toDetail(s: Service | null, slug: string): ServiceDetail | null {
  if (s) {
    return {
      ...toSummary(s),
      id: s.id,
      heroTitle: s.heroTitle || s.title,
      heroDescription: s.heroDescription,
      deliverables: s.deliverables ?? [],
      stepsHeading: s.stepsHeading || 'How we work',
      steps: s.steps ?? [],
      packagesHeading: s.packagesHeading || 'Pre-Built Packages for Easy Start',
      packages: (s.packages ?? []).map((p) => ({ ...p, includes: (p.includes ?? []).map((i) => i.item) })),
      faqs: s.faqs ?? [],
      cta: { heading: s.cta?.heading, text: s.cta?.text, bullets: (s.cta?.bullets ?? []).map((b) => b.item) },
    }
  }
  const base = SERVICE_FALLBACKS.find((f) => f.slug === slug)
  if (!base) return null
  if (base.illustration === 'ai') return { ...base, ...AI_SERVICE_DETAIL }
  return {
    ...base,
    heroTitle: base.title,
    heroDescription: base.shortDescription,
    deliverables: [],
    stepsHeading: '',
    steps: [],
    packagesHeading: '',
    packages: [],
    faqs: [],
    cta: { bullets: [] },
  }
}
