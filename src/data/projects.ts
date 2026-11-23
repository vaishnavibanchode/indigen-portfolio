export interface Project {
  slug: string
  title: string
  subtitle: string
  client: string
  category: 'Shopify' | 'Web' | 'SaaS' | 'Healthcare'
  categories: string[]
  year: string
  role: string
  stack: string[]
  description: string
  challenge: string
  solution: string
  results: string[]
  cover: string
  gallery: string[]
  liveUrl: string
  testimonial?: {
    quote: string
    author: string
    role: string
  }
}

export const PROJECTS: Project[] = [
  {
    slug: 'aspm-india',
    title: 'ASPM India',
    subtitle: 'Dual-portal digital presence for nursing institute & multi-speciality hospital',
    client: 'ASPM Educational Trust & Hospital Group',
    category: 'Healthcare',
    categories: ['Healthcare', 'Web'],
    year: '2024',
    role: 'Full-Stack Architecture & UI/UX',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
    description: 'A unified digital platform serving two critical stakeholders: an accredited nursing institute with student admissions pipelines, and an interconnected multi-speciality hospital with department directories and appointment booking.',
    challenge: 'The institution was operating with fragmented legacy web pages, leading to confused prospective students and patients struggling to find specialized doctor schedules or department admissions.',
    solution: 'We engineered a synchronized multi-domain portal using Next.js App Router, separating educational admissions funnels from urgent clinical patient paths while maintaining unified brand identity and backend content management.',
    results: [
      'TODO: Verify verified admissions increase metric with client',
      'TODO: Add Google Lighthouse benchmark score confirmation',
      'TODO: Client testimonial pending approval from medical director',
    ],
    cover: '/placeholders/aspm-india-cover.svg',
    gallery: [
      '/placeholders/aspm-india-detail-1.svg',
      '/placeholders/aspm-india-detail-2.svg',
    ],
    liveUrl: 'https://aspm.example.com [TODO: Replace with verified production URL]',
    testimonial: {
      quote: '[TODO: Client quote pending formal verification]',
      author: '[TODO: Director Name]',
      role: 'Medical Director, ASPM India',
    },
  },
  {
    slug: 'haus-of-glam',
    title: 'Haus of Glam',
    subtitle: 'Luxury salon & beauty aesthetic landing experience',
    client: 'Haus of Glam Studio',
    category: 'Web',
    categories: ['Web'],
    year: '2024',
    role: 'Creative Direction & Frontend Engineering',
    stack: ['React', 'GSAP Motion', 'Tailwind CSS', 'Vite'],
    description: 'An editorial-grade digital experience for a premium beauty salon, featuring smooth parallax micro-interactions, treatment menus, and direct WhatsApp / calendar reservation booking.',
    challenge: 'High-end salon clientele were dropping off due to generic booking forms and lack of brand prestige in the existing digital footprint.',
    solution: 'Designed an elegant, motion-first dark aesthetic with editorial typography and frictionless 2-step appointment reservations.',
    results: [
      'TODO: Add conversion rate improvement stat once confirmed',
      'TODO: Confirm average time on page metric',
    ],
    cover: '/placeholders/haus-of-glam-cover.svg',
    gallery: [
      '/placeholders/haus-of-glam-detail-1.svg',
    ],
    liveUrl: 'https://hausofglam.example.com [TODO: Replace with verified production URL]',
  },
  {
    slug: 'protribe-global',
    title: 'ProTribe Global',
    subtitle: 'Full-stack global talent marketplace & collaborative networking platform',
    client: 'ProTribe Global Inc.',
    category: 'SaaS',
    categories: ['SaaS', 'Web'],
    year: '2024',
    role: 'Full-Stack Engineering & Database Architecture',
    stack: ['Next.js 14', 'Express', 'Prisma ORM', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
    description: 'A scalable corporate web application enabling international vetted professionals to connect, contract, and collaborate across global enterprise projects.',
    challenge: 'Needed a performant system capable of handling complex relational schemas (profiles, portfolios, contracts, payment milestones) with sub-100ms response times.',
    solution: 'Architected a Next.js frontend with an Express API gateway, Prisma ORM, and PostgreSQL database backed by Redis caching and JWT authentication.',
    results: [
      'TODO: Insert verified active talent profile count',
      'TODO: Measure API latency benchmarks across EU and US nodes',
    ],
    cover: '/placeholders/protribe-cover.svg',
    gallery: [
      '/placeholders/protribe-detail-1.svg',
      '/placeholders/protribe-detail-2.svg',
    ],
    liveUrl: 'https://protribeglobal.example.com [TODO: Replace with verified production URL]',
  },
  {
    slug: 'radhey-direct',
    title: 'Radhey Direct',
    subtitle: 'HoReCa B2B procurement ecosystem: Kitchen, Vendor & Admin multi-apps',
    client: 'Radhey Logistics & Distribution',
    category: 'SaaS',
    categories: ['SaaS'],
    year: '2024',
    role: 'Product Architecture & Mobile/Web Engineering',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'Tailwind CSS'],
    description: 'A 3-sided enterprise application suite streamlining procurement between hotels/restaurants/cafés (HoReCa), commercial kitchen managers, wholesale vendors, and central logistics dispatch.',
    challenge: 'Commercial restaurant kitchens were placing chaotic late-night orders over telephone calls, resulting in 20%+ fulfillment discrepancies and delayed morning deliveries.',
    solution: 'Built dedicated role-based portals: Kitchen Order App for chefs, Vendor Inventory Portal for suppliers, and Central Dispatch Admin with live WebSocket delivery telemetry.',
    results: [
      'TODO: Quantify order discrepancy reduction percentage',
      'TODO: Confirm monthly gross merchandise volume tracked',
    ],
    cover: '/placeholders/radhey-direct-cover.svg',
    gallery: [
      '/placeholders/radhey-direct-detail-1.svg',
      '/placeholders/radhey-direct-detail-2.svg',
    ],
    liveUrl: 'https://radheydirect.example.com [TODO: Enterprise internal tool]',
  },
  {
    slug: 'shabari-naturals',
    title: 'Shabari Naturals',
    subtitle: 'High-converting organic wellness D2C Shopify storefront',
    client: 'Shabari Naturals Ayurvedic Co.',
    category: 'Shopify',
    categories: ['Shopify'],
    year: '2023',
    role: 'Shopify Plus Theme Architecture & CRO',
    stack: ['Shopify Liquid', 'Hydrogen', 'Tailwind CSS', 'Klaviyo', 'Razorpay'],
    description: 'A bespoke Shopify e-commerce platform built for a premium natural organics brand, optimized for lightning-fast mobile loading and frictionless checkout.',
    challenge: 'The brand suffered from slow mobile page speeds and cart abandonment on standard off-the-shelf templates.',
    solution: 'Engineered a custom theme with modular sections, optimized image delivery, quick-add drawer, and integrated one-click payment gateways.',
    results: [
      'TODO: Confirm mobile conversion rate uplift %',
      'TODO: Add Average Order Value (AOV) change metric',
    ],
    cover: '/placeholders/shabari-cover.svg',
    gallery: [
      '/placeholders/shabari-detail-1.svg',
    ],
    liveUrl: 'https://shabarinaturals.example.com [TODO: Replace with verified production URL]',
  },
  {
    slug: 'sai-shree-hospital',
    title: 'Sai Shree Hospital',
    subtitle: 'Clinical emergency & super speciality hospital portal',
    client: 'Sai Shree Super Speciality Hospital, Nashik',
    category: 'Healthcare',
    categories: ['Healthcare', 'Web'],
    year: '2023',
    role: 'Frontend Engineering & Accessibility Design',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    description: 'A modern, accessible clinical landing portal highlighting multi-speciality departments, emergency triage guidelines, consultant profiles, and direct tele-consultation scheduling.',
    challenge: 'Patients and emergency attendants needed instant, frictionless access to emergency contact numbers, doctor specialties, and facility locations without navigation barriers.',
    solution: 'Designed an emergency-first UX architecture with high-contrast emergency banners, rapid doctor directory search, and ADA/WCAG-compliant contrast ratios.',
    results: [
      'TODO: Add emergency hotline call-through increase metric',
      'TODO: Verify accessibility audit score confirmation',
    ],
    cover: '/placeholders/sai-shree-cover.svg',
    gallery: [
      '/placeholders/sai-shree-detail-1.svg',
    ],
    liveUrl: 'https://saishreehospital.example.com [TODO: Replace with verified production URL]',
  },
]
