/** Home page copy (kept in code, as in v1). */

export const HERO = {
  title: 'Stop losing time, leads and money to manual work.',
  sub: 'Nepaxis is a software and app development company in Dubai. We build the AI tools, websites and apps that help businesses answer customers faster, cut busywork and grow without hiring a full in-house tech team. Managed from our Dubai office, built by our own engineers in Kathmandu, Nepal.',
  note: 'No obligation. We reply within one working day.',
}

export const OFFICES = {
  title: 'Dubai for you. Nepal for the build.',
  sub: "You get a local partner in Dubai and a dedicated engineering team in Kathmandu, working together on the same business day. That's how we give you agency-level quality at a fair price.",
  locations: [
    {
      key: 'dubai',
      label: 'Your local partner',
      city: 'Dubai, UAE',
      timeZone: 'Asia/Dubai',
      image: 'hero-dubai',
      cells: ['Client meetings, in person or online', 'Project planning and fixed quotes', 'Contracts and invoicing as a UAE company', 'Your single point of contact'],
    },
    {
      key: 'nepal',
      label: 'Our in-house engineering team',
      city: 'Kathmandu, Nepal',
      timeZone: 'Asia/Kathmandu',
      image: 'hero-nepal',
      cells: ['Designers, developers and AI engineers', 'Web, app and custom software builds', 'Cloud, DevOps and testing', 'Ongoing support and maintenance'],
    },
  ],
}

export const PAIN_POINTS = {
  title: "Dubai moves fast. Most businesses' tech doesn't.",
  accent: 'Sound familiar?',
  sub: 'These are the problems we hear most from owners and managers in Dubai, and exactly how we solve them.',
  items: [
    { title: 'Hiring an in-house tech team costs too much.', desc: 'Salaries, visas, equipment and months of recruiting, before a single line of code is written.', fix: 'Get a full team of designers, developers and cloud engineers for a fraction of the cost, managed from Dubai.', link: { label: 'Dedicated team', href: '/#starting-points' } },
    { title: 'Your team spends hours on copy-paste work.', desc: 'Invoices, follow-ups, reports and data entry eat into time that should go to customers and sales.', fix: 'We automate repetitive workflows and connect your tools, so the busywork runs on its own and your team focuses on growth.', link: { label: 'Workflow automation', href: 'service:ai-automation' } },
    { title: 'Customer messages on WhatsApp and Instagram go unanswered for hours.', desc: 'In Dubai, customers expect a reply in minutes. Slow answers send them straight to a competitor.', fix: 'We set up AI assistants that reply instantly, 24/7, answer common questions, capture leads and pass hot ones to your team.', link: { label: 'WhatsApp automation', href: 'service:whatsapp-automation' } },
    { title: 'Your last developer disappeared after launch.', desc: 'No updates, no fixes, no one to call when something breaks.', fix: 'We stay after launch with ongoing support and maintenance, and the same team that built it keeps it running.', link: { label: 'Support and maintenance', href: '/#process' } },
  ],
}

export const COMPARISON = {
  title: 'Big-agency quality without big-agency prices',
  sub: 'Freelancers are cheap but risky. Large agencies are reliable but expensive. Hiring in-house means salaries, visas and months of recruiting. Nepaxis sits in the middle.',
  columns: ['', 'Freelancer', 'Large agency', 'In-house team', 'Nepaxis'],
  rows: [
    ['Cost', 'Low', 'High', 'Highest (salaries, visas)', 'Fair, fixed quotes'],
    ['Reliability', 'Risky', 'Good', 'Good', 'Dedicated team'],
    ['Local presence in Dubai', 'Rarely', 'Yes', 'Yes', 'Dubai office + Nepal engineering team'],
    ['Full range of skills', 'One person', 'Yes', 'Takes months to hire', 'Design, dev, cloud, AI, marketing'],
    ['Speed to start', 'Fast', 'Slow', 'Very slow', 'Within days'],
    ['Support after launch', 'Uncertain', 'Extra cost', 'Yes', 'Included plans'],
  ],
}

export const VALUE_PROPS = [
  { title: 'Local accountability', desc: 'A Dubai company you can meet, call and hold to account.', image: 'value-accountability' },
  { title: 'Fair, transparent cost', desc: 'Engineering in Nepal keeps prices lower without cutting quality.', image: 'value-cost' },
  { title: 'Same working day', desc: "Only 1 hour 45 minutes apart, so work moves forward while you're at the office.", image: 'value-sameday' },
]

export const PROCESS = {
  title: 'No surprises, no disappearing acts',
  sub: 'Your project lead in Dubai keeps you updated, and the Kathmandu team builds during your working day.',
  steps: [
    { title: 'Free consultation', desc: "We learn your business, your goals and what's slowing you down." },
    { title: 'Fixed quote and plan', desc: 'A clear scope, timeline and price, agreed before any work starts.' },
    { title: 'Design and build', desc: 'You see progress every week and can give feedback at every stage.' },
    { title: 'Test and launch', desc: 'We test everything, launch and train your team.' },
    { title: 'Handover and support', desc: 'We hand over everything you own, and the same team stays on to fix, improve and grow what we built.' },
  ],
}

export const HOME_SERVICES = {
  title: 'Software and App Development Services in Dubai',
  label: 'What we do',
  sub: 'Start with one service. Add more as you grow. Same team, same standards.',
}

export const STARTING_POINTS = {
  title: 'Not sure where to begin? Pick a starting point.',
  items: [
    { badge: 'Free', title: 'AI Readiness Call', description: 'A 15-minute call to find where AI and automation can save you the most time.', note: 'No obligation.', price: 'Free', priceAccent: true, from: false, button: { label: 'Book a call', variant: 'outline-black' as const } },
    { badge: 'Quick win', title: 'WhatsApp AI Assistant', description: 'An assistant that answers customers and captures leads around the clock.', note: 'One-time setup. Optional support from AED 299/month. Meta message fees extra.', price: 'AED 3,999', from: true, button: { label: 'Get a quote', variant: 'outline-black' as const } },
    { badge: 'Grow', title: 'Website That Sells', description: 'A fast, SEO-ready website built to bring in enquiries from Google.', note: 'One-time, fixed quote.', price: 'AED 4,999', from: true, button: { label: 'Get a quote', variant: 'primary' as const } },
    { badge: 'Scale', title: 'Dedicated Team', description: 'Your own designers and developers, managed from Dubai, billed monthly.', note: 'Per full-time developer. Half-time from AED 4,000/month.', price: 'AED 7,500', priceSuffix: '/ month', priceAccent: true, from: true, button: { label: 'Talk to us', variant: 'black' as const } },
  ],
}

export const SECTORS = {
  title: 'Built for the sectors that drive Dubai',
  items: [
    { title: 'Startups and SMEs', desc: 'MVPs, websites and lean tech teams so you can launch fast and grow without big overheads.', image: 'sector-startups', w: 1152, h: 864 },
    { title: 'Real estate', desc: 'Lead capture, property listing portals and WhatsApp assistants that follow up with every enquiry.', image: 'sector-realestate', w: 1600, h: 1195 },
    // Stand-in artwork until a "Tech companies" illustration is supplied
    { title: 'Tech companies', desc: 'Outsourced development and dedicated engineers to add capacity without hiring in Dubai.', image: 'sector-startups', w: 1152, h: 864 },
    { title: 'Retail', desc: 'Mobile apps, stock and order tools, and WhatsApp updates that keep customers informed around the clock.', image: 'sector-retail-b', w: 1152, h: 864 },
  ],
}

export const HOME_FAQ = {
  title: 'Questions Dubai businesses ask us',
  items: [
    { question: 'What does Nepaxis do?', answer: 'Nepaxis is a Dubai-registered technology company that helps UAE businesses save time and grow with AI and WhatsApp automation, websites, mobile apps, custom software, cloud services and digital marketing. Nepaxis manages projects from its Dubai office, while its own in-house engineering team in Kathmandu, Nepal does the build.' },
    { question: 'Is Nepaxis a registered company in the UAE?', answer: 'Yes. Nepaxis Technologies LLC is registered in Dubai, with its office at RAG Global Business Hub, Al Qusais. It is VAT-registered in the UAE (TRN 105201238000001), so clients sign contracts and receive tax invoices from a local UAE company.' },
    { question: 'Why does Nepaxis have a team in Nepal?', answer: 'Nepaxis has its engineering team in Kathmandu, Nepal because Nepal has a strong pool of skilled engineers at a fairer cost than Dubai. This lets Nepaxis offer agency-level quality at lower prices, while clients still deal with a Dubai company for contracts, invoicing and project management.' },
    { question: 'Is it cheaper to outsource than to hire an in-house team in Dubai?', answer: 'For most small and medium businesses, yes. Hiring in-house in Dubai means salaries, visas, equipment and months of recruiting. Outsourcing to a partner like Nepaxis gives you a ready team of designers, developers and engineers, and you only pay for the work you need.' },
    { question: 'Is it safe to outsource work to an offshore team?', answer: "Yes, when the offshore team is managed by a locally registered company. With Nepaxis, the contract, invoicing and project lead are with a Dubai-registered company, and the work is done by Nepaxis's own in-house engineers in Nepal, not freelancers." },
    { question: 'How does Nepaxis work with clients?', answer: 'Nepaxis follows five steps: a free consultation, a fixed quote and plan, design and build with weekly progress updates, test and launch, then handover and support. Each client has one project lead in Dubai as their main point of contact from start to finish.' },
    { question: 'How does Nepaxis communicate and share progress?', answer: 'Nepaxis shares progress every week, through calls, email or WhatsApp, and clients can meet the team in Dubai or online. Kathmandu is only 1 hour 45 minutes ahead of Dubai, so the Nepal team works during UAE business hours and questions are answered the same day.' },
    { question: 'How does Nepaxis price its work?', answer: 'Nepaxis prices most projects with a fixed quote, agreed before any work starts, so there are no surprise costs. Businesses that need ongoing help can hire a dedicated Nepaxis team on a monthly basis. Every engagement starts with a free 15-minute consultation.' },
    { question: 'Does Nepaxis provide support after a project is launched?', answer: 'Yes. Nepaxis offers ongoing support and maintenance after launch, and the same team that built the project keeps it updated, secure and improving. Clients do not have to find a new provider when something needs fixing.' },
    { question: 'Does Nepaxis work with businesses outside Dubai?', answer: 'Yes. Nepaxis works with businesses across the UAE, including Abu Dhabi and Sharjah, as well as across the GCC and internationally. Meetings can take place in person in Dubai or online.' },
  ],
}

export const HOME_CTA = {
  heading: "Tell us what's slowing your business down.",
  text: "In a free 15-minute call, we'll look at your situation and give you 2–3 practical ideas, whether or not you work with us.",
  submitLabel: 'Book my free consultation',
  bullets: ['No obligation, no hard sell', 'Reply within one working day', 'Meet us in Dubai or online'],
}
