/** Services page copy that is not part of a service in the CMS. */

export const SERVICES_HERO = {
  title: 'Software, AI and Marketing Services in Dubai',
  text: 'Nepaxis is a Dubai technology company with its own engineering and marketing teams in Nepal. We build your software, automate the routine work, keep it running and bring in customers. One company does all of it, so nothing is handed between suppliers.',
  audience: 'For startups, SMEs, agencies and tech companies, in the UAE and abroad.',
}

/** Problem → service. `href` "service:<slug>" is resolved against the services in the CMS. */
export const SERVICE_FINDER = {
  title: 'Not sure which service you need?',
  accent: 'Start from the problem.',
  items: [
    { problem: 'We need a website, or ours looks dated.', label: 'Web Development', href: 'service:web-development' },
    { problem: 'Our customers want to book or order from their phones.', label: 'Mobile App Development', href: 'service:mobile-app-development' },
    { problem: 'We run the business on spreadsheets.', label: 'Custom Software Development', href: 'service:custom-software' },
    { problem: 'Our team repeats the same tasks every day.', label: 'AI & Automation', href: 'service:ai-automation' },
    { problem: 'Customers message us on WhatsApp and we reply late.', label: 'WhatsApp Automation', href: 'service:whatsapp-automation' },
    { problem: 'Our site goes down, or the cloud bill keeps rising.', label: 'Cloud and DevOps', href: 'service:cloud-devops' },
    { problem: 'We have a good product but too few enquiries.', label: 'Digital Marketing', href: 'service:digital-marketing' },
    { problem: "It's a mix, or I don't know yet.", label: 'Book a free 15-minute call', href: 'booking' },
  ],
}

export const SERVICES_PROCESS = {
  title: 'How we work',
  steps: [
    { title: 'Free consultation', desc: 'A short call to understand what you need.' },
    { title: 'Fixed quote and plan', desc: 'You see the scope, schedule and price before committing.' },
    { title: 'Design and build', desc: 'You review the work at every stage.' },
    { title: 'Test and launch', desc: 'Checked with real users and real data before going live.' },
    { title: 'Handover and support', desc: 'Everything we make is yours, and we stay on to help.' },
  ],
}

export const IN_BRIEF = {
  title: 'Nepaxis in brief',
  text: 'Nepaxis Technologies is registered in both the UAE and Nepal. The Dubai office is at RAG Global Business Hub, Al Qusais 2, and the engineering office is at Baneshwor Complex, Kathmandu.',
  facts: [
    { label: 'Founded', value: '2025', big: true },
    { label: 'People on the team', value: '25', big: true },
    { label: 'Offices: Dubai and Kathmandu', value: '2', big: true },
    { label: 'Services under one roof', value: '7', big: true },
  ],
}

export const SERVICES_FAQ = {
  title: 'Frequently asked questions',
  items: [
    { question: 'What services does Nepaxis offer?', answer: "Nepaxis offers seven services: web development, mobile app development, custom software development, AI and automation, WhatsApp automation, cloud and DevOps, and digital marketing. All seven are delivered by Nepaxis's own staff." },
    { question: 'Can I take just one service?', answer: 'Yes. Most clients begin with a single project, such as a website or a WhatsApp setup, and add other services later if they need them.' },
    { question: 'How much do Nepaxis services cost?', answer: 'Every project is quoted individually. After the free call you receive a fixed quote in writing, and work begins only once you approve it.' },
    { question: 'How long does a project take?', answer: 'It depends on the service. A WhatsApp setup can take one to two weeks, a company website three to six weeks, and a custom app or business system several months. Each service page gives a typical timeline.' },
    { question: 'Does Nepaxis work with companies outside the UAE?', answer: 'Yes. Most Nepaxis clients are in Dubai and the wider UAE, and Nepaxis also works with companies in other countries, with meetings held online.' },
    { question: 'Who will I deal with during a project?', answer: 'A project lead in Dubai is your main contact from the first call to handover. The engineers and marketers doing the work are Nepaxis employees in Kathmandu, and you can speak to them directly when it helps.' },
    { question: 'How do I get started?', answer: 'Book a free 15-minute call or send a WhatsApp message. Nepaxis replies within one working day, and you can meet in Dubai or online.' },
  ],
}

export const SERVICES_CTA_TEXT = 'Book a free 15-minute call and leave with 2 to 3 practical ideas for your business.'
