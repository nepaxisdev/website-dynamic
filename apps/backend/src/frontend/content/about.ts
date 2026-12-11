// About page copy, carried over unchanged from the v1 site.

export const ABOUT = {
  intro:
    'Nepaxis Technologies is a UAE-registered technology company built on a simple but powerful conviction: that world-class engineering should be accessible, accountable, and built to last.',
  introduction:
    'Headquartered in Dubai and operating a dedicated engineering hub in Nepal, we exist at the intersection of global ambition and technical excellence, serving enterprises, scale-ups, and governments across 15+ countries who demand more than vendors. They demand partners.',
  why: {
    heading: 'We built Nepaxis to be the antidote to overpromised and underdelivered technology services across the globe.',
    text: "Our model is deliberate: a commercially sharp presence in Dubai - one of the world's most dynamic business capitals, backed by a high-caliber engineering team rooted in Nepal's rapidly emerging technology ecosystem.",
  },
  nepal: {
    label: 'The Nepali Engineering Advantage',
    title: "Nepal's technology talent pool is one of Asia's best-kept secrets, and we intend to keep leveraging it.",
    text: "Our model is deliberate: a commercially sharp presence in Dubai - one of the world's most dynamic business capitals, backed by a high-caliber engineering team rooted in Nepal's rapidly emerging technology ecosystem.",
    builders: 'When you work with Nepaxis, you get engineers who own their work, the real builders.',
  },
  build: {
    title: 'We operate across the full digital stack across 15+ countries',
    items: ['Brand Identity', 'Product Design', 'DevOps', 'E-Commerce', 'SAAS', 'Government Enterprise Systems', 'Cloud Architecture'],
  },
  approach: ['Scalable By Design', 'Secure by Default', 'Maintained with Discipline'],
  operating: [
    {
      place: 'Dubai',
      text: 'Dubai gives us proximity to clients across the GCC, Europe, and beyond - the trust, the timezone, and the commercial infrastructure to engage at an enterprise level.',
    },
    { place: 'Nepal', text: 'Nepal gives us the engineering depth to deliver without compromise.' },
  ],
  drive: {
    lead: 'We are not interested in building digital products that look good in a pitch deck and fall apart in production. Every system we architect, every team we assemble, and every product we build is built with one question in mind:',
    quote: 'Will this still be an asset for our client in five years?',
    close: 'That is the Nepaxis standard. And it is non-negotiable.',
  },
  brochureText: 'You can catch all the details of our services by downloading our service brochure below.',
  brochureFallback: 'https://drive.google.com/uc?export=download&id=1x1kVPoeZaI9VFPjU6xvle9SePYs8-nWH',
}

const DEV_TEXT =
  'Our engineering team builds high-performance digital products using modern frameworks, scalable architecture, and efficient development practices.'

export const CAPABILITIES: { group: string; text: string; items: { name: string; img: string }[] }[] = [
  {
    group: 'Design',
    text: 'We create cohesive brand systems and intuitive digital experiences that elevate how your business is perceived across every touchpoint.',
    items: [
      { name: 'Branding & Visual Identity', img: 'branding-visual' },
      { name: 'UI/UX Design', img: 'ui-ux-design' },
      { name: 'Digital & Print Media', img: 'digital-print-media' },
    ],
  },
  {
    group: 'Development',
    text: DEV_TEXT,
    items: [
      { name: 'Web Development', img: 'web-development' },
      { name: 'Mobile App Development', img: 'mobile-development' },
      { name: 'Software Development', img: 'software-development' },
      { name: 'Tech Stack Expertise', img: 'expert' },
    ],
  },
  {
    group: 'Cloud & Data Services',
    text: DEV_TEXT,
    items: [
      { name: 'Cloud & AWS Services', img: 'cloud' },
      { name: 'DevOps & Infrastructure', img: 'dev-ops' },
      { name: 'Data & Analytics', img: 'analytics' },
    ],
  },
  {
    group: 'Marketing & Growth',
    text: 'We execute data-driven marketing strategies that improve visibility, accelerate acquisition, and enhance long-term customer engagement.',
    items: [
      { name: 'Growth Hacking', img: 'growth-hacking' },
      { name: 'Search & Performance Marketing', img: 'seo' },
      { name: 'Social Media Marketing', img: 'social-media' },
      { name: 'Content & Brand marketing', img: 'content-marketing' },
      { name: 'Analytics & Reporting', img: 'data-reporting' },
    ],
  },
  {
    group: 'Expert Services',
    text: 'Our strategic and operational support ensures that every digital initiative is planned, executed, and maintained with precision and clarity.',
    items: [{ name: 'Consulting & Support', img: 'support' }],
  },
]
