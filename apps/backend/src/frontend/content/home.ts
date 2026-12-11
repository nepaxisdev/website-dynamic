/** Home page copy from the Figma design (kept in code, as in v1). */

export const HERO = {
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
  title: 'Most of the businesses we talk to in Dubai say at least one of these.',
  accent: 'Sound Familiar?',
  items: [
    { title: 'Hiring an in-house tech team costs too much.', desc: 'Salaries, visas, equipment and months of recruiting, before a single line of code is written.', fix: 'Get a full team of designers, developers and cloud engineers for a fraction of the cost, managed from Dubai.' },
    { title: 'Your team spends hours on copy-paste work.', desc: 'Invoices, follow-ups, reports and data entry eat into time that should go to customers and sales.', fix: 'We automate the repetitive work with smart workflows and AI tools, so your team can focus on customers and sales.' },
    { title: 'Customer messages on WhatsApp and Instagram go unanswered for hours.', desc: 'In Dubai, customers expect a reply in minutes. Slow answers send them straight to a competitor.', fix: 'We set up AI assistants that reply instantly, 24/7, answer common questions, capture leads and pass hot ones to your team.' },
    { title: 'Your last developer disappeared after launch.', desc: 'No updates, no fixes, no one to call when something breaks.', fix: 'We stay after launch with ongoing support and maintenance, and the same team that built it keeps it running.' },
  ],
}

export const COMPARISON = {
  title: 'Big-agency quality without big-agency prices',
  sub: 'Get a full team of designers, developers and cloud engineers for a fraction of the cost, managed from Dubai.',
  columns: ['', 'Freelancer', 'Large Agency', 'In-House Team', 'Nepaxis'],
  rows: [
    ['Cost', 'Low', 'High', 'Highest (Salaries, Visas)', 'Fair, fixed quotes'],
    ['Reliability', 'Risky', 'Good', 'Good', 'Dedicated Team'],
    ['Local Presence in Dubai', 'Rarely', 'Yes', 'Yes', 'Dubai Office + Nepal Engineering'],
    ['Full Range of Skills', 'One Person', 'Yes', 'Takes months to hire', 'Design, dev, cloud, AI, marketing'],
    ['Speed to start', 'Fast', 'Slow', 'Very Slow', 'Within days'],
    ['Support after launch', 'Uncertain', 'Extra Cost', 'Yes', 'Included plans'],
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
    { title: 'Build with weekly updates', desc: 'You see progress every week and can give feedback at every stage.' },
    { title: 'Launch and handover', desc: 'We launch, train your team and hand over everything you own' },
    { title: 'Ongoing support', desc: 'The same team stays on to fix, improve and grow what we built.' },
  ],
}

export const STARTING_POINTS = {
  title: 'Not sure where to begin? Pick a starting point.',
  items: [
    { badge: 'Free', title: 'AI Readiness Call', description: 'A 15-minute call to find where AI and automation can save you the most time.', note: 'No Obligation.', price: 'AED 0', priceAccent: true, from: false, button: { label: 'Book a call', variant: 'outline-black' as const } },
    { badge: 'Quick', title: 'WhatsApp AI Assistant', description: 'An assistant that answers customers and captures leads around the clock.', note: 'One-time setup. Optional support from AED 299/month. Meta message fees extra.', price: 'AED 3,999', from: true, button: { label: 'Get a Quote', variant: 'outline-black' as const } },
    { badge: 'Grow', title: 'Website That Sells', description: 'A fast, SEO-ready website built to bring in enquiries from Google.', note: 'One-time, fixed quote.', price: 'AED 4,999', from: true, button: { label: 'Get A Quote', variant: 'primary' as const } },
    { badge: 'Scale', title: 'Dedicated Developer', description: 'A full-time developer from our Kathmandu team, managed from Dubai and working your hours.', note: 'Per full-time developer. Half-time from AED 4,000/month.', price: 'AED 7,500', priceSuffix: '/ month', priceAccent: true, from: true, button: { label: 'Talk to us', variant: 'black' as const } },
  ],
}

export const SECTORS = {
  title: 'Built for the sectors that drive Dubai',
  sub: "You get a local partner in Dubai and a dedicated engineering team in Kathmandu, working together on the same business day. That's how we give you agency-level quality at a fair price.",
  items: [
    { title: 'Real estate', desc: 'Lead capture, property listing portals and WhatsApp assistants that follow up with every enquiry.', image: 'sector-realestate', w: 1600, h: 1195 },
    { title: 'Retail and ecommerce', desc: 'Online stores, mobile shopping apps and inventory tools that sell around the clock.', image: 'sector-retail-b', w: 1152, h: 864 },
    { title: 'Healthcare and clinics', desc: 'Appointment booking, patient reminders and secure internal systems.', image: 'sector-healthcare', w: 1152, h: 864 },
    { title: 'Startups and SMEs', desc: 'MVPs and lean teams to launch fast and grow without big overheads.', image: 'sector-startups', w: 1152, h: 864 },
  ],
}

export const HOME_FAQ = {
  title: 'Questions Dubai businesses ask us',
  items: [
    { question: 'What does Nepaxis do?', answer: 'Nepaxis is a Dubai-based software development and AI company. We build websites, mobile apps, custom software and AI automations, and we run cloud, DevOps and digital marketing, with project management in Dubai and an in-house engineering team in Kathmandu.' },
    { question: 'Is Nepaxis a registered company in the UAE?', answer: 'Yes. Nepaxis Technologies LLC is registered in Dubai, with its office at RAG Global Business Hub, Al Qusais. It is VAT-registered in the UAE (TRN 105201238000001), so clients sign contracts and receive tax invoices from a local UAE company.' },
    { question: 'Why does Nepaxis have a team in Nepal?', answer: "Nepal has a deep pool of skilled engineers and designers. Running our own team there, rather than outsourcing it, lets us keep quality high and prices fair, and Kathmandu is only 1 hour 45 minutes ahead of Dubai, so we work during your business day." },
    { question: 'Is it cheaper to outsource than to hire an in-house team in Dubai?', answer: 'For most projects, yes. You avoid recruitment, visas, salaries and office costs, and you get a full team of designers, developers and engineers instead of one or two hires, at a fixed, agreed price.' },
    { question: 'Is it safe to outsource work to an offshore team?', answer: 'With us, your contract is with a UAE company, the code and accounts are yours, and we sign NDAs on request. You get weekly updates and access to the work in progress, so nothing happens out of sight.' },
    { question: 'How does Nepaxis work with clients?', answer: 'We start with a free consultation, then agree a fixed scope, timeline and price. Your project lead in Dubai manages the work, and the Kathmandu team builds it with weekly updates until launch and handover.' },
    { question: 'How does Nepaxis communicate and share progress?', answer: 'You get one project lead, a shared channel on WhatsApp, Slack or Teams, a weekly progress update and demo, and meetings in person in Dubai or online whenever you need them.' },
    { question: 'How does Nepaxis price its work?', answer: 'Most projects are fixed-price, agreed before work starts. Ongoing work, such as support or a dedicated developer, is a fixed monthly fee. There are no hidden costs.' },
    { question: 'Does Nepaxis provide support after a project is launched?', answer: 'Yes. Every project includes a warranty period, and we offer monthly support plans so the same team keeps fixing, improving and growing what we built.' },
    { question: 'Does Nepaxis work with businesses outside Dubai?', answer: 'Yes. We work with clients across the UAE and the wider GCC, and with businesses in other regions, online.' },
  ],
}

export const HOME_CTA = {
  heading: "Tell us what's slowing your business down.",
  text: "In a free 15-minute call, we'll look at your situation and give you 2–3 practical ideas, whether or not you work with us.",
  bullets: ['No obligation, no hard sell', 'Reply within one working day', 'Meet us in Dubai or online'],
}
