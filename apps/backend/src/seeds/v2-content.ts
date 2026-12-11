/**
 * Seeds sample V2 content from the Figma design: services, tags, categories, articles,
 * one case study and office details. Safe to re-run (skips existing slugs).
 *   npm run seed:v2 -w apps/backend
 */
import config from '@payload-config'
import fs from 'fs'
import path from 'path'
import { getPayload, type Payload } from 'payload'
import { fileURLToPath } from 'url'
import { AI_SERVICE_DETAIL, SERVICE_FALLBACKS } from '../frontend/content/services'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const publicImages = path.resolve(dirname, '../../public/images/v2')

// ---------- Lexical helpers ----------
type Node = Record<string, unknown>
const text = (t: string, bold = false): Node => ({ type: 'text', text: t, format: bold ? 1 : 0, detail: 0, mode: 'normal', style: '', version: 1 })
const para = (...children: Node[]): Node => ({ type: 'paragraph', children, direction: 'ltr', format: '', indent: 0, version: 1, textFormat: 0 })
const p = (t: string) => para(text(t))
const h2 = (t: string): Node => ({ type: 'heading', tag: 'h2', children: [text(t)], direction: 'ltr', format: '', indent: 0, version: 1 })
const ul = (items: Node[][]): Node => ({
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  children: items.map((children, i) => ({ type: 'listitem', value: i + 1, children, direction: 'ltr', format: '', indent: 0, version: 1 })),
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
})
const upload = (id: number): Node => ({ type: 'upload', relationTo: 'media', value: id, fields: null, format: '', version: 3 })
const doc = (...children: Node[]) => ({ root: { type: 'root', children, direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 } })

// ---------- helpers ----------
async function media(payload: Payload, file: string, alt: string) {
  const name = path.basename(file)
  const existing = await payload.find({ collection: 'media', where: { alt: { equals: alt } }, limit: 1 })
  if (existing.docs[0]) return existing.docs[0].id
  const data = fs.readFileSync(file)
  const mimetype = name.endsWith('.png') ? 'image/png' : 'image/webp'
  const doc = await payload.create({ collection: 'media', data: { alt }, file: { data, name, size: data.length, mimetype } })
  return doc.id
}

async function upsertBySlug<T extends 'categories' | 'tags' | 'services' | 'articles' | 'case-studies'>(payload: Payload, collection: T, slug: string, data: Record<string, unknown>) {
  const found = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, draft: true })
  if (found.docs[0]) return found.docs[0].id as number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const created = await payload.create({ collection, data: { ...data, slug } as any })
  return created.id as number
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// ---------- content ----------
const TAGS = ['IT Team in Nepal', 'Remote Teams', 'Human Resources', 'Ecommerce', 'Social Media', 'Education', 'Healthcare', 'Finance', 'Travel', 'Entertainment', 'Real Estate', 'Technology']

const ARTICLES = [
  { title: 'How Dubai Businesses Build Winning Remote Teams in Nepal', quote: 'Stop overpaying. Start growing with a Nepal remote team.', category: 'IT Team in Nepal', tags: ['IT Team in Nepal', 'Remote Teams', 'Human Resources'], date: '2026-05-08', image: 'value-sameday' },
  { title: 'Odoo for Ecommerce Manage Inventory Sales and Accounting', quote: 'Run your store with clarity, control, and one connected system.', category: 'Ecommerce', tags: ['Ecommerce', 'Technology'], date: '2026-05-08', image: 'sector-retail-b' },
  { title: 'Cloud Solutions for Seamless Team Collaboration', quote: 'Empower your team to work smarter with integrated tools and real-time communication.', category: 'SaaS', tags: ['Technology', 'Remote Teams'], date: '2026-06-15', image: 'value-cost' },
  { title: 'AI-Driven Patient Monitoring Systems', quote: 'Enhance patient care with predictive analytics and continuous monitoring technologies.', category: 'Healthcare', tags: ['Healthcare', 'Technology'], date: '2026-07-10', image: 'sector-healthcare' },
  { title: 'Virtual Classrooms and Interactive Learning Platforms', quote: 'Transform education with engaging, accessible, and personalized digital experiences.', category: 'Education', tags: ['Education'], date: '2026-08-22', image: 'value-accountability' },
  { title: 'Automated Expense Tracking and Reporting Tools', quote: 'Simplify your financial management with smart automation and detailed insights.', category: 'Finance', tags: ['Finance', 'Technology'], date: '2026-09-30', image: 'value-cost' },
  { title: 'Personalized Itinerary Planner powered by AI', quote: 'Create unforgettable journeys tailored to your preferences and schedule.', category: 'Travel', tags: ['Travel', 'Entertainment'], date: '2026-10-12', image: 'sector-startups' },
  { title: 'Smart Home Integration for Modern Living', quote: 'Connect and control your home devices effortlessly from anywhere.', category: 'Real Estate', tags: ['Real Estate', 'Technology'], date: '2026-11-05', image: 'sector-realestate' },
  { title: 'Data-Driven Campaign Management Platform', quote: 'Maximize your ROI with targeted strategies and analytics.', category: 'Marketing', tags: ['Social Media'], date: '2026-12-01', image: 'sector-retail-a' },
]

const articleBody = (imageId: number) =>
  doc(
    p('Hiring software talent in Dubai is expensive and slow. Salaries, visas and office space add up before a single feature ships. More UAE companies are now pairing a local project lead with a dedicated engineering team in Nepal.'),
    h2('Why Nepal works for Dubai businesses'),
    p('Kathmandu is only 1 hour 45 minutes ahead of Dubai, so the team works during your business day. English is widely spoken in the tech sector, and a growing pool of engineers has experience with international clients.'),
    upload(imageId),
    h2('What to look for in a partner'),
    ul([[text('A registered UAE company, ', true), text('so contracts and invoices are local.')], [text('A dedicated team, ', true), text('not freelancers who rotate between clients.')], [text('Weekly demos, ', true), text('so you always see progress.')]]),
    p('Read more about how we work on our services page, or get in touch for a free 15-minute call.'),
  )

async function run() {
  const payload = await getPayload({ config })
  const log = (m: string) => payload.logger.info(`[seed:v2] ${m}`)

  // Services
  const serviceIds: Record<string, number> = {}
  for (const [i, s] of SERVICE_FALLBACKS.entries()) {
    const isAi = s.illustration === 'ai'
    serviceIds[s.slug] = await upsertBySlug(payload, 'services', s.slug, {
      title: s.title,
      order: i,
      shortDescription: s.shortDescription,
      illustration: s.illustration,
      heroDescription: isAi ? AI_SERVICE_DETAIL.heroDescription : s.shortDescription,
      ...(isAi && {
        heroTitle: AI_SERVICE_DETAIL.heroTitle,
        deliverables: AI_SERVICE_DETAIL.deliverables,
        stepsHeading: AI_SERVICE_DETAIL.stepsHeading,
        steps: AI_SERVICE_DETAIL.steps,
        packagesHeading: AI_SERVICE_DETAIL.packagesHeading,
        packages: AI_SERVICE_DETAIL.packages.map((pk) => ({ ...pk, includes: pk.includes.map((item) => ({ item })) })),
        faqs: AI_SERVICE_DETAIL.faqs,
        cta: { ...AI_SERVICE_DETAIL.cta, bullets: AI_SERVICE_DETAIL.cta.bullets.map((item) => ({ item })) },
      }),
    })
  }
  log('services ready')

  // Tags + categories
  const tagIds: Record<string, number> = {}
  for (const t of TAGS) tagIds[t] = await upsertBySlug(payload, 'tags', slugify(t), { name: t })
  // SEED_SCOPE=core: services + tags only (no demo articles, categories, case studies or media).
  if (process.env.SEED_SCOPE === 'core') {
    log('tags ready; SEED_SCOPE=core, skipping demo articles and case studies')
    process.exit(0)
  }
  const catIds: Record<string, number> = {}
  for (const c of new Set(ARTICLES.map((a) => a.category))) catIds[c] = await upsertBySlug(payload, 'categories', slugify(c), { name: c })
  log('tags and categories ready')

  // Articles
  for (const a of ARTICLES) {
    const cover = await media(payload, path.join(publicImages, `${a.image}.webp`), a.title)
    await upsertBySlug(payload, 'articles', slugify(a.title), {
      title: a.title.slice(0, 65),
      short_quote: a.quote.slice(0, 65),
      category: catIds[a.category],
      tags: a.tags.map((t) => tagIds[t]),
      cover_image: cover,
      text: articleBody(cover),
      publishedAt: new Date(`${a.date}T09:00:00+04:00`).toISOString(),
      _status: 'published',
    })
  }
  log('articles ready')

  // Case study
  const caseCover = await media(payload, path.resolve(dirname, 'assets/case-cover.png'), 'Logistics brokerage dashboard')
  for (const [n, suffix] of [
    [22, ''],
    [21, ' (Phase 2)'],
  ] as const) {
    await upsertBySlug(payload, 'case-studies', `freight-rate-confirmation-extraction${suffix ? '-phase-2' : ''}`, {
      title: `Automating Freight Rate Confirmation Extraction for a 45-Person Logistics Brokerage${suffix}`,
      caseNumber: n,
      service: serviceIds['ai-automation'],
      engagement: 'Custom AI System Build',
      subtitle: 'A document extraction pipeline that cut manual data entry by 84% and paid for itself in under six weeks.',
      cover_image: caseCover,
      overview: {
        heading: 'How Dubai Businesses Build Winning Remote Teams in Nepal',
        industry: 'B2B Logistics & Freight Brokerage',
        companySize: '45 employees',
        challenge: 'Operations staff spent 22+ hours daily manually extracting shipment details from PDF rate confirmations and updating their transport management system.',
        solution: 'Built a custom Python and LLM document extraction pipeline with human-in-the-loop confidence scoring and direct ERP API sync.',
        metrics: [
          { value: '84%', label: 'reduction in manual data entry time' },
          { value: '11 sec', note: '(from 14 minutes)', label: 'average document processing speed' },
          { value: '6 weeks', label: 'payback period' },
        ],
        coreSystems: 'Custom Transport Management System (TMS), Microsoft Outlook, QuickBooks Enterprise',
      },
      text: doc(
        h2('The Challenge'),
        p('Processing 120 to 160 freight shipments daily created a severe administrative bottleneck. Coordinators had to manually open incoming PDF rate confirmations, extract 24 distinct data fields—such as pickup windows, weights, commodity codes, and accessorial fees—and re-key them into the TMS. This repetitive workflow consumed over 22 combined staff hours every day at an average of 14 minutes per document, introduced a 6.5% manual transcription error rate that triggered invoice disputes, and left the company unable to scale during peak freight seasons without hiring three additional coordinators.'),
        upload(caseCover),
        h2('The Solution'),
        p('We engineered an automated document ingestion and extraction pipeline integrated directly into their existing email and TMS infrastructure, ensuring zero disruption to dispatch workflows:'),
        ul([
          [text('Automated Email Capture: ', true), text('Monitors dedicated dispatch inboxes, classifies incoming rate confirmation PDFs by carrier format, and queues them for instant parsing.')],
          [text('Structured AI Extraction: ', true), text('Uses a Python pipeline with zero-data-retention enterprise LLM endpoints to convert unstructured PDFs into standardized JSON payloads.')],
          [text('Deterministic Validation: ', true), text('Cross-checks extracted carrier MC numbers against FMCSA databases, validates weight limits, and verifies line-haul and fuel surcharge math before database entry.')],
          [text('Human-in-the-Loop Review Queue: ', true), text('Auto-pushes documents scoring above 98% confidence directly into the TMS, while routing low-confidence or handwritten files to a one-click side-by-side verification screen.')],
        ]),
        upload(caseCover),
        h2('Implementation Timeline'),
        p('The entire system moved from audit to live production in four weeks. During Week 1, we audited 500 historical rate confirmations across 40 carrier templates and mapped the TMS API endpoints. Weeks 2 and 3 focused on building the extraction pipeline, validation rules, and review interface in a staging environment, followed by Week 4 shadow testing alongside live operations, threshold tuning, and team training before full cutover.'),
        h2('Operational Results (Measured 60 Days Post-Launch)'),
        p('Within two months of deployment, the brokerage eliminated its administrative backlog and absorbed a 25% seasonal shipment spike using existing staff:'),
        ul([
          [text('84% reduction ', true), text('in manual data entry time, freeing up 18.5 coordinator hours daily for carrier negotiation and exception handling.')],
          [text('11 seconds ', true), text('average processing speed per document, down from 14 minutes.')],
          [text('99.4% data accuracy ', true), text('across auto-approved shipments, cutting billing and dispatch discrepancies by more than 80%.')],
          [text('Under 6 weeks ', true), text('to full ROI payback, saving the annual payroll cost of three planned administrative hires.')],
        ]),
        upload(caseCover),
      ),
      publishedAt: new Date(Date.now() - n * 86400000).toISOString(),
      _status: 'published',
    })
  }
  log('case studies ready')

  process.exit(0)
}

try {
  await run()
} catch (err) {
  console.error(err)
  process.exit(1)
}
