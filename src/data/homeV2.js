/* ------------------------------------------------------------------
   NYABIX — Home page content
   Performance-oriented, conversion-led consultancy copy aligned with
   DESIGN.md.
------------------------------------------------------------------- */

export const navV2 = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  {
    label: 'Capabilities',
    href: '#services',
    heading: 'Capabilities',
    intro: 'AI strategy, digital engineering, and conversion-focused execution built for measurable growth.',
    children: [
      { label: 'AI Strategy & Automation', desc: 'LLMs, copilots & workflow ROI', href: '#services' },
      { label: 'Enterprise Web Platforms', desc: 'Fast, resilient customer & SaaS apps', href: '#services' },
      { label: 'Mobile Product Engineering', desc: 'iOS, Android & cross-platform apps', href: '#services' },
      { label: 'Experience & Conversion UX', desc: 'Interfaces engineered to convert', href: '#services' },
      { label: 'Cloud & MLOps', desc: 'Reliable infrastructure that scales', href: '#services' },
      { label: 'Quality & Performance QA', desc: 'Release confidence at enterprise speed', href: '#services' },
    ],
  },
  {
    label: 'Sectors',
    href: '#industries',
    heading: 'Sectors',
    intro: 'Proven playbooks across regulated and high-velocity markets.',
    children: [
      { label: 'Healthcare & Life Sciences', desc: 'Digital care & compliant AI tools', href: '#industries' },
      { label: 'Fintech & Banking', desc: 'Risk scoring, payments & portals', href: '#industries' },
      { label: 'Education & EdTech', desc: 'Adaptive learning & LMS suites', href: '#industries' },
      { label: 'Logistics & Supply Chain', desc: 'Predictive routing & fleet visibility', href: '#industries' },
      { label: 'Retail & E-commerce', desc: 'High-converting stores & personalization', href: '#industries' },
      { label: 'Real Estate', desc: 'Smart listings, CRMs & tenant hubs', href: '#industries' },
    ],
  },
  { label: 'Results', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const aiBanner = {
  kicker: 'NYABIX AI Lab',
  title: 'Move from AI experiments to measurable business impact',
  body: 'We turn executive AI priorities into production systems that cut operational cost, accelerate sales, and unlock new revenue.',
  cta: 'Schedule an AI Audit',
};

/* Hero focus areas — deep blue field + bold red conversion CTAs */
export const slides = [
  {
    kicker: 'AI & Automation Consultancy',
    shortLabel: 'AI Strategy',
    title: 'Turn bold AI ideas into measurable business momentum',
    body: 'We design, build, and deploy enterprise AI systems that automate high-cost workflows and drive real revenue growth.',
    primary: 'Schedule Strategy Review',
    art: 'ai',
    photo: `${import.meta.env.BASE_URL}ai-hero-2.webp`,
    metric: '3.4×',
    metricLabel: 'faster time from AI pilot to live production',
    hue: 225,
  },
  {
    kicker: 'Mobile Product Growth',
    shortLabel: 'Mobile Apps',
    title: 'Mobile experiences built for retention and revenue',
    body: 'High-speed iOS, Android, and cross-platform products engineered around clear customer journeys and repeat engagement.',
    primary: 'Begin Implementation',
    art: 'mobile',
    photo: `${import.meta.env.BASE_URL}hand-phone-app.webp`,
    metric: '4.8★',
    metricLabel: 'average rating across enterprise launches',
    hue: 195,
  },
  {
    kicker: 'Enterprise Web & SaaS',
    shortLabel: 'Web Platforms',
    title: 'High-converting web platforms engineered to scale',
    body: 'Customer portals, SaaS products, and enterprise web systems designed for clarity, speed, and conversion performance.',
    primary: 'Request Proposal',
    art: 'web',
    photo: `${import.meta.env.BASE_URL}web-hero.webp`,
    photoClass: 'hs__photo--wide',
    metric: '42%',
    metricLabel: 'average lift in qualified lead conversion',
    hue: 232,
  },
  {
    kicker: 'Custom Digital Engineering',
    shortLabel: 'Custom Build',
    title: 'Software systems architected around your commercial goals',
    body: 'From executive roadmap to production release, our senior team ships reliable software with zero guesswork.',
    primary: 'Consult with an Architect',
    art: 'code',
    metric: '140+',
    metricLabel: 'production platforms delivered worldwide',
    hue: 210,
  },
  {
    kicker: 'Embedded AI Teams',
    shortLabel: 'Dedicated Teams',
    title: 'Scale your delivery velocity in days, not quarters',
    body: 'Dedicated AI engineers, product designers, and architects who integrate straight into your roadmap and ship from week one.',
    primary: 'Build Your Team',
    art: 'team',
    metric: '48h',
    metricLabel: 'average kickoff from scoping to active sprint',
    hue: 205,
  },
];

export const servicesV2 = [
  { title: 'AI & Machine Learning', body: 'Custom LLM assistants, predictive analytics, and intelligent automation tied directly to KPIs.', icon: 'ai' },
  { title: 'Enterprise Web Platforms', body: 'Fast, resilient web platforms and SaaS applications architected for rapid business growth.', icon: 'web' },
  { title: 'Mobile App Engineering', body: 'Native and cross-platform apps focused on frictionless UX, speed, and lasting retention.', icon: 'mobile' },
  { title: 'Conversion-Led UX Design', body: 'Clear, persuasive product interfaces and design systems that turn visitors into customers.', icon: 'design' },
  { title: 'Cloud, DevOps & MLOps', body: 'Automated pipelines, resilient cloud infrastructure, and observability across AWS, Azure, and GCP.', icon: 'cloud' },
  { title: 'Quality & Performance QA', body: 'Automated end-to-end, load, and security testing so every release ships with confidence.', icon: 'qa' },
];

export const industries = [
  {
    title: 'Healthcare',
    body: 'Patients expect healthcare providers to be easy to find, easily accessible and simple to book. We build secure, user friendly healthcare websites with appointment booking, doctor profiles, service pages, patient inquiry forms and responsive designs that make accessing healthcare information straightforward.',
    icon: 'heart',
    features: ['Appointment booking flows', 'Doctor & clinic profiles', 'Patient inquiry portals'],
  },
  {
    title: 'Finance',
    body: 'Financial institutions require trust, clarity, and airtight security. We develop responsive finance websites with interactive calculators, service breakdowns, client portals, compliance-ready forms, and seamless user journeys that convert visitors into long-term clients.',
    icon: 'money',
    features: ['Interactive calculators', 'Client service portals', 'Compliance-ready forms'],
  },
  {
    title: 'Banking',
    body: 'Modern banking customers expect fast, frictionless digital experiences. We build scalable banking web platforms featuring intuitive navigation, loan and account comparison tools, branch locators, secure inquiry workflows, and mobile-first layouts.',
    icon: 'shield',
    features: ['Loan & account comparisons', 'Branch & ATM locators', 'Secure inquiry workflows'],
  },
  {
    title: 'Retail',
    body: 'Stand out in a competitive retail market with a fast, engaging digital storefront. We create retail websites that showcase product catalogs, store locators, seasonal promotions, and omnichannel integrations designed to drive both online and in-store sales.',
    icon: 'building',
    features: ['Dynamic product catalogs', 'Omnichannel integrations', 'Store locators & promos'],
  },
  {
    title: 'E-Commerce',
    body: 'Turn browsers into loyal buyers with high-converting online stores. Our e-commerce web solutions include custom product pages, smart search and filtering, secure checkout flows, payment gateway integrations, and inventory management support.',
    icon: 'cart',
    features: ['Smart search & filtering', 'Secure checkout flows', 'Payment & inventory sync'],
  },
  {
    title: 'Education',
    body: 'Empower students, parents, and educators with accessible learning platforms. We build education websites featuring course catalogs, online admissions, event calendars, student portals, and responsive designs optimized for every device.',
    icon: 'book',
    features: ['Course catalogs & LMS', 'Online admissions flow', 'Student & parent portals'],
  },
  {
    title: 'Logistics',
    body: 'Streamline operations and improve shipment visibility with a purpose-built logistics website. We develop tracking portals, quote request forms, service route showcases, and B2B dashboards that keep clients informed at every step.',
    icon: 'truck',
    features: ['Live shipment tracking', 'Quote request workflows', 'B2B route dashboards'],
  },
  {
    title: 'Real Estate',
    body: 'Help buyers and renters discover their next property effortlessly. We create real estate websites with advanced property search filters, interactive maps, virtual tour embeds, agent profiles, and lead-capture inquiry forms.',
    icon: 'pin',
    features: ['Advanced search filters', 'Interactive property maps', 'Virtual tour embeds'],
  },
  {
    title: 'Hospitality',
    body: 'Deliver a welcoming digital experience before guests even arrive. We design hospitality websites with room and amenity galleries, direct booking integrations, dining menus, guest reviews, and mobile-optimized reservation flows.',
    icon: 'hotel',
    features: ['Direct booking engines', 'Room & dining galleries', 'Mobile reservation flows'],
  },
  {
    title: 'Travel & Tourism',
    body: 'Inspire travelers and simplify trip planning with visually rich web solutions. We build travel and tourism websites featuring tour package listings, itinerary builders, real-time booking engines, destination guides, and multilingual support.',
    icon: 'globe',
    features: ['Tour package listings', 'Interactive itineraries', 'Multilingual booking'],
  },
  {
    title: 'Automotive',
    body: 'Drive more showroom visits and service bookings with a sleek automotive website. We develop inventory listings, vehicle comparison tools, test-drive scheduling, financing calculators, and service appointment portals.',
    icon: 'rocket',
    features: ['Live vehicle inventory', 'Comparison & financing', 'Test-drive scheduling'],
  },
  {
    title: 'Fitness & Wellness',
    body: 'Motivate your community and grow memberships online. We create fitness and wellness websites with class schedules, trainer profiles, membership plans, online booking, and engaging visual storytelling that reflects your brand energy.',
    icon: 'life',
    features: ['Live class schedules', 'Membership plan tiers', 'Trainer booking portals'],
  },
  {
    title: 'Manufacturing',
    body: 'Showcase your industrial capabilities and capture qualified B2B leads. We build manufacturing websites with structured product specs, downloadable catalogs, quality certifications, distributor portals, and custom RFQ forms.',
    icon: 'layers',
    features: ['Structured spec catalogs', 'Distributor portals', 'Custom RFQ lead forms'],
  },
  {
    title: 'Consultants & Professional Firms',
    body: 'Establish authority and win high-value clients with a polished digital presence. We develop websites for consulting and professional firms featuring case studies, thought-leadership blogs, partner bios, service overviews, and consultation booking forms.',
    icon: 'users',
    features: ['Case study libraries', 'Partner & insight hubs', 'Consultation booking'],
  },
  {
    title: 'SaaS',
    body: 'Communicate product value clearly and accelerate user sign-ups. We craft high-performance SaaS websites with interactive product demos, tiered pricing tables, feature breakdowns, integration directories, and conversion-focused landing pages.',
    icon: 'code',
    features: ['Interactive product demos', 'Tiered pricing tables', 'Integration directories'],
  },
];

export const solutions = {
  title: 'Solutions engineered for clarity, speed, and ROI',
  body: 'Whether you are launching a flagship AI product or modernizing legacy systems, NYABIX brings the strategy and execution to move fast.',
  items: [
    { label: 'Applied AI', icon: 'ai' },
    { label: 'Generative AI', icon: 'star' },
    { label: 'Mobile Apps', icon: 'mobile' },
    { label: 'Cloud Scale', icon: 'cloud' },
    { label: 'Conversion UX', icon: 'design' },
    { label: 'Data & BI', icon: 'chart' },
    { label: 'API Systems', icon: 'layers' },
    { label: 'Security', icon: 'lock' },
    { label: 'Growth Ops', icon: 'megaphone' },
  ],
};

export const techStack = {
  Frontend: ['React', 'Next.js', 'Vue', 'Angular', 'TypeScript', 'CSS'],
  Mobile: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo', 'Firebase'],
  Backend: ['Node.js', 'Python', 'Django', 'FastAPI', 'Go', 'Laravel'],
  'Cloud & Data': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'PostgreSQL'],
  'AI & ML': ['OpenAI API', 'LangChain', 'PyTorch', 'TensorFlow', 'Hugging Face', 'Pandas'],
};

export const clientsV2 = ['Lumora', 'Kestrel', 'Orbitly', 'Fernway', 'Quantix', 'Helixa', 'Brightpath', 'Novanta', 'Zentro', 'Arcwell', 'Mavik', 'Solenne'];

export const locations = ['United States', 'Pakistan'];

export const footerV2 = [
  {
    title: 'Capabilities',
    links: [
      { label: 'AI & Automation', href: '#services' },
      { label: 'Enterprise Web', href: '#services' },
      { label: 'Mobile Products', href: '#services' },
      { label: 'Conversion UX', href: '#services' },
      { label: 'Cloud & MLOps', href: '#services' },
    ],
  },
  {
    title: 'Sectors',
    links: [
      { label: 'Healthcare', href: '#industries' },
      { label: 'Fintech', href: '#industries' },
      { label: 'Education', href: '#industries' },
      { label: 'Logistics', href: '#industries' },
      { label: 'E-commerce', href: '#industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Results', href: '#work' },
      { label: 'Clients', href: '#clients' },
      { label: 'Contact', href: '#contact' },
    ],
  },
];

export const trustHighlights = [
  {
    icon: 'chart',
    title: '9+ Years',
    desc: 'Of enterprise SAP ECC & S/4HANA delivery',
  },
  {
    icon: 'shield',
    title: 'Clean Core First',
    desc: 'ATC-compliant, TDD-verified, upgrade-safe code',
  },
  {
    icon: 'layers',
    title: 'Full Lifecycle',
    desc: 'From requirement gathering & technical specs to go-live & hypercare',
  },
  {
    icon: 'award',
    title: 'Certified Expertise',
    desc: 'SAP Certified ABAP & Fiori Application Developers on staff',
  },
  {
    icon: 'globe',
    title: 'Global Delivery Experience',
    desc: 'Proven track record across US and international enterprise environments',
  },
];
