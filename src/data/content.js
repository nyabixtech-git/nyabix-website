/* ------------------------------------------------------------------
   NYABIX — site content
   Every piece of text, number and list on the site lives here.
   Replace the placeholder values with your real company details.
------------------------------------------------------------------- */

export const company = {
  name: 'NYABIX Solutions',
  phone: '+92 300 1NYABIX',
  phoneDigits: '+92 300 1692249',
  phoneHref: 'tel:+92300 1692249',
  email: 'nyabix.tech@gmail.com',
  address: '1st Floor, 463-B, Block B, Adamjee Nagar Society, Karachi, Pakistan',
  bookingUrl: '#contact',
  website: 'https://www.nyabix.com',
};

export const navLinks = [
  { label: 'Process', href: '#process' },
  {
    label: 'About',
    href: '#why',
    children: [
      { label: 'Why NYABIX', href: '#why', desc: 'How we work and what sets us apart' },
      { label: 'Leadership', href: '#leadership', desc: 'Meet the people behind the team' },
      { label: 'Testimonials', href: '#testimonials', desc: 'What our clients say' },
    ],
  },
  {
    label: 'Services',
    href: '#services',
    mega: true,
    children: [
      { label: 'AI & Machine Learning', href: '#services', desc: 'Intelligent products and automation' },
      { label: 'Web Development', href: '#services', desc: 'Fast, scalable web platforms' },
      { label: 'Mobile Development', href: '#services', desc: 'iOS, Android and cross-platform' },
      { label: 'UI/UX Design', href: '#services', desc: 'Research-led product design' },
      { label: 'DevOps & Cloud', href: '#services', desc: 'Pipelines, infra and scaling' },
      { label: 'QA Automation', href: '#services', desc: 'Test suites that ship with confidence' },
      { label: 'Project Management', href: '#services', desc: 'Agile delivery you can see' },
      { label: 'Dedicated Teams', href: '#engagement', desc: 'Engineers who join your team' },
    ],
  },
  { label: 'Case Studies', href: '#cases' },
  { label: 'Resources', href: '#faq' },
];

export const hero = {
  eyebrow: 'Enterprise Software & AI',
  titleStart: 'We build',
  rotatingWords: ['Products', 'Platforms', 'Capabilities', 'Outcomes'],
  titleEnd: 'for regulated businesses',
  subtitle: 'Secure, predictable engineering for mission-critical systems.',
  body: 'NYABIX delivers compliant, production-grade software and AI that reduces risk and accelerates time-to-value for enterprise teams.',
  primaryCta: 'Schedule a Technical Call',
  secondaryCta: 'Explore Case Studies',
};

/* Placeholder client names — replace with your real client logos */
export const clientLogos = ['Lumora', 'Kestrel', 'Orbitly', 'Fernway', 'Quantix', 'Helixa', 'Brightpath', 'Novanta'];

export const proofCards = {
  projects: { value: '120+', label: 'Successful Projects' },
  engineering: {
    title: 'Engineering excellence, measured',
    lines: [
      { value: 1500000, suffix: '+', label: 'lines of code shipped' },
      { value: 10000, suffix: '+', label: 'bugs fixed' },
    ],
  },
  team: {
    title: 'Dedicated Development Teams',
    body: 'Handpicked engineers working as an extension of your team.',
    initials: ['AK', 'SR', 'MH', 'ZA', 'FN'],
  },
};

/* TODO: replace with your real numbers */
export const stats = [
  { value: 48, suffix: ' Hrs', label: 'Time to resource a team' },
  { value: 24, suffix: ' Hrs', label: 'Avg client feedback turnaround' },
  { value: 4.9, decimals: 1, suffix: '', label: 'Client Rating' },
  { value: 5, suffix: '/5', label: 'Review Score' },
  { text: 'Daily', label: 'Communication Updates' },
  { value: 98, suffix: '%', label: 'Product Success Rate' },
  { value: 8, suffix: ' Years', label: 'Building software' },
  { value: 60, suffix: '+', label: 'Engineers & designers' },
];

/* Placeholder media names — replace with real press logos */
export const media = ['TechDaily', 'StartupWire', 'DevWeekly', 'Business Today', 'CodeTimes', 'The Product Post', 'Cloud Review', 'AI Journal'];

export const services = [
  {
    tab: 'AI & ML',
    title: 'Enterprise AI',
    body: 'Production-ready AI: LLM assistants, document intelligence, predictive models and MLOps for secure, compliant deployments.',
    tags: ['LLM applications', 'Document AI', 'Predictive analytics', 'MLOps'],
    icon: 'ai',
  },
  {
    tab: 'Web Development',
    title: 'Web Development',
    body: 'Fast, accessible and scalable web platforms — from marketing sites to complex SaaS dashboards — built with React, Next.js, Node and modern APIs.',
    tags: ['React / Next.js', 'Node.js', 'SaaS platforms', 'APIs'],
    icon: 'web',
  },
  {
    tab: 'Mobile Development',
    title: 'Mobile Development',
    body: 'Native and cross-platform apps for iOS and Android that feel smooth, load fast and are built to grow with your users.',
    tags: ['iOS', 'Android', 'React Native', 'Flutter'],
    icon: 'mobile',
  },
  {
    tab: 'UI/UX Design',
    title: 'UI/UX Design',
    body: 'Research-led product design: user flows, wireframes, prototypes and design systems that make complex products feel simple.',
    tags: ['Product discovery', 'Prototyping', 'Design systems', 'Usability'],
    icon: 'design',
  },
  {
    tab: 'DevOps & Cloud',
    title: 'DevOps & Cloud',
    body: 'Automated CI/CD, infrastructure as code and cloud architecture on AWS, Azure and GCP, so you can release often and scale safely.',
    tags: ['AWS / Azure / GCP', 'CI/CD', 'Kubernetes', 'Monitoring'],
    icon: 'cloud',
  },
  {
    tab: 'QA Automation',
    title: 'QA Automation',
    body: 'Automated and manual testing that catches issues early — end-to-end suites, performance testing and release confidence on every sprint.',
    tags: ['E2E testing', 'Performance', 'Regression', 'Test strategy'],
    icon: 'qa',
  },
  {
    tab: 'Project Management',
    title: 'Project Management',
    body: 'Agile delivery with sprint planning, clear reporting and a single point of contact, so you always know progress, scope and budget.',
    tags: ['Scrum', 'Roadmaps', 'Reporting', 'Stakeholder updates'],
    icon: 'pm',
  },
];

export const engagement = {
  title: 'Engagement Models & Expertise',
  intro: 'Flexible engagement options — from full product delivery to dedicated engineering teams and long-term partnerships.',
  cards: [
    {
      title: 'Industry-Focused Product Development',
      body: 'Build compliant, reliable software for regulated industries. We deliver secure, scalable products for healthcare, finance and education.',
      listTitle: 'What we deliver',
      list: ['Healthcare platforms built for compliance', 'Fintech systems & payment workflows', 'EdTech and learning platforms', 'Analytics, integrations & domain features'],
    },
    {
      title: 'Hire Dedicated Developers',
      body: 'Scale your team quickly with vetted engineers who plug straight into your workflow and tools, with predictable delivery from day one.',
      listTitle: 'Who you can hire',
      list: ['Full-stack & backend developers', 'QA automation specialists', 'UI/UX designers & product experts', 'Cloud & DevOps engineers', 'Mobile engineers (iOS, Android, cross-platform)'],
    },
    {
      title: 'Software Development Outsourcing',
      body: 'Hand off a whole project and keep full visibility. Our outsourcing model pairs strong engineering with structured agile delivery.',
      listTitle: 'Benefits',
      list: ['Cost-optimized engineering capacity', 'Round-the-clock development cycles', 'Security, governance & code quality', 'Full visibility via agile dashboards'],
    },
  ],
  cta: 'Talk to Our Experts',
};

export const whyUs = {
  title: 'Why NYABIX',
  intro: 'Engineered for reliability, clarity and measurable results.',
  items: [
    { title: 'Industry Expertise', body: 'Healthcare, fintech and other regulated domains — we reduce ramp time with domain-aware engineering.', icon: 'shield' },
    { title: 'Product-Led Engineering', body: 'Clear strategy from product leads and disciplined delivery from engineers focused on outcomes.', icon: 'globe' },
    { title: 'Top-Tier Talent', body: 'Vetted engineers proficient in modern frameworks, security and cloud architecture.', icon: 'star' },
    { title: 'Transparent Delivery', body: 'Agile processes, reporting and frequent demos so you always know progress and risk.', icon: 'chart' },
  ],
  cta: 'Request a Technical Assessment',
};

export const processSteps = [
  { title: 'Discover', body: 'Understand goals, users and technical requirements', icon: 'search' },
  { title: 'Design', body: 'Wireframes, prototypes and UI alignment before build', icon: 'pen' },
  { title: 'Develop', body: 'Modular, scalable engineering with agile best practice', icon: 'code' },
  { title: 'Deploy', body: 'Cloud-ready pipelines for frequent, safe releases', icon: 'rocket' },
  { title: 'Support', body: 'Monitoring, enhancements and long-term maintenance', icon: 'life' },
];

/* TODO: replace with your real leadership team */
export const leadership = [
  { name: 'Founder Name', role: 'Founder & CEO', bio: 'Add a short bio: years of experience, what they lead, and the vision behind NYABIX.', initials: 'FN' },
  { name: 'Partner Name', role: 'Managing Partner', bio: 'Add a short bio: the teams they run, notable products, and how they drive delivery.', initials: 'PN' },
];

/* Case studies live in their own file (they also power the detail pages) */
export { caseStudies } from './caseStudies';

/* TODO: replace with genuine reviews from your clients */
export const testimonials = Array.from({ length: 8 }, (_, i) => ({
  name: `Client Name ${i + 1}`,
  role: 'Role, Company',
  text: 'Add a real review from one of your clients here — two or three sentences about working with NYABIX and the results you delivered.',
  initials: `C${i + 1}`,
}));

export const ctaBand = {
  title: "Ready to build enterprise-grade software?",
  body: 'Whether you need a dedicated team, a secure AI deployment, or end-to-end product delivery, NYABIX delivers with predictable governance and clear milestones.',
  cta: 'Schedule a Consultation',
};

export const faqs = [
  { q: 'Why should I choose NYABIX for custom software development?', a: 'We combine strong engineering, flexible engagement models and a business-first approach. We learn your goals, recommend the right technology and deliver software aligned with how your business grows.' },
  { q: 'What software development services does NYABIX provide?', a: 'Custom software, web and mobile apps, SaaS products, cloud applications, AI development, UI/UX design, QA automation and dedicated development teams — from discovery and prototyping through launch and ongoing improvement.' },
  { q: 'Should we build custom software or use an off-the-shelf tool?', a: 'Custom software makes sense when existing tools cannot support your workflows, integrations or growth plans. We can review your requirements and tell you honestly whether custom, customised or off-the-shelf is the better path.' },
  { q: 'When should a company modernize its existing applications?', a: 'When legacy systems start limiting performance, security, integrations or new features. We assess your current stack and plan a step-by-step modernization rather than a risky full rewrite.' },
  { q: 'Is offshore development cost-effective?', a: 'Yes. It gives you access to skilled engineers without the overhead of growing an in-house team, and our project management, QA and communication processes keep quality high.' },
  { q: 'Can NYABIX scale our team as our needs change?', a: 'Yes. You can add or reduce engineers as your roadmap changes, and we adjust team composition across technologies without you repeating the hiring process.' },
  { q: 'How do you price custom software projects?', a: 'Cost depends on scope, complexity, integrations, team size and timeline. After a short discovery call we provide a clear estimate based on your specific requirements.' },
  { q: 'Can NYABIX take over an existing project?', a: 'Yes. We review the codebase, architecture and documentation first, then agree a practical roadmap for continuing or improving the project.' },
];

export const footer = {
  blurb: 'Custom software, AI and dedicated engineering teams for ambitious businesses.',
  columns: [
    {
      title: 'Services',
      links: [
        { label: 'AI & ML', href: '#services' },
        { label: 'Web Development', href: '#services' },
        { label: 'Mobile Apps', href: '#services' },
        { label: 'UI/UX Design', href: '#services' },
        { label: 'DevOps & Cloud', href: '#services' },
        { label: 'QA Automation', href: '#services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '#why' },
        { label: 'Process', href: '#process' },
        { label: 'Case Studies', href: '#cases' },
        { label: 'Careers', href: '#careers' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Testimonials', href: '#testimonials' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Privacy Policy', href: '#' },   // TODO: link your policy page
        { label: 'Terms of Service', href: '#' }, // TODO: link your terms page
      ],
    },
  ],
};
