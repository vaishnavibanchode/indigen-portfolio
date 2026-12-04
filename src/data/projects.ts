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
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Motion', 'Node.js'],
    description: 'A unified digital platform serving two critical stakeholders: an accredited nursing institute with student admissions pipelines, and an interconnected hospital site with department directories and consultation inquiries.',
    challenge: 'The institution operated fragmented legacy web pages, making it difficult for prospective nursing students and incoming patients to navigate admissions and hospital departments.',
    solution: 'We engineered a synchronized web experience separating academic admissions funnels from clinical hospital journeys while maintaining a cohesive brand system and shared content architecture.',
    results: [
      'TODO: Add verified admissions inquiry metric from client',
      'TODO: Add Lighthouse benchmark confirmation post-launch',
      'TODO: Add approved testimonial from medical director',
    ],
    cover: '/placeholders/aspm-india-cover.svg',
    gallery: [
      '/placeholders/aspm-india-detail-1.svg',
      '/placeholders/aspm-india-detail-2.svg',
    ],
    liveUrl: 'TODO: Add verified production URL',
    testimonial: {
      quote: 'TODO: Client quote pending formal approval',
      author: 'TODO: Client Representative',
      role: 'ASPM India',
    },
  },
  {
    slug: 'haus-of-glam',
    title: 'Haus of Glam',
    subtitle: 'Luxury salon & beauty aesthetic landing page',
    client: 'Haus of Glam Studio',
    category: 'Web',
    categories: ['Web'],
    year: '2024',
    role: 'Creative Direction & Frontend Engineering',
    stack: ['React', 'GSAP', 'Tailwind CSS', 'Vite'],
    description: 'An editorial-grade landing page for a luxury beauty salon, featuring smooth scroll micro-interactions, curated treatment menus, and direct appointment booking.',
    challenge: 'Salon visitors were dropping off due to generic booking forms and a digital presence that did not reflect the studio’s in-person aesthetic.',
    solution: 'Designed a motion-first dark editorial experience with refined typography, service showcases, and frictionless reservation flows.',
    results: [
      'TODO: Add verified booking inquiry metric once confirmed',
      'TODO: Add engagement duration benchmark',
    ],
    cover: '/placeholders/haus-of-glam-cover.svg',
    gallery: [
      '/placeholders/haus-of-glam-detail-1.svg',
    ],
    liveUrl: 'TODO: Add verified production URL',
  },
  {
    slug: 'protribe-global',
    title: 'ProTribe Global',
    subtitle: 'Full-stack Next.js, Express & Prisma talent platform',
    client: 'ProTribe Global',
    category: 'SaaS',
    categories: ['SaaS', 'Web'],
    year: '2024',
    role: 'Full-Stack Engineering & Database Architecture',
    stack: ['Next.js', 'Express', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'TypeScript'],
    description: 'A full-stack Next.js, Express, and Prisma web platform enabling global professionals and organizations to connect, manage profiles, and collaborate seamlessly.',
    challenge: 'Required a reliable relational backend and responsive frontend capable of handling structured user profiles, role permissions, and dynamic workflows.',
    solution: 'Architected a Next.js client paired with an Express REST API, Prisma ORM, and PostgreSQL schema for type-safe end-to-end data integrity.',
    results: [
      'TODO: Insert verified active user milestone',
      'TODO: Add production API telemetry summary',
    ],
    cover: '/placeholders/protribe-cover.svg',
    gallery: [
      '/placeholders/protribe-detail-1.svg',
      '/placeholders/protribe-detail-2.svg',
    ],
    liveUrl: 'TODO: Add verified production URL',
  },
  {
    slug: 'radhey-direct',
    title: 'Radhey Direct',
    subtitle: 'HoReCa B2B ecosystem: kitchen, vendor & admin applications',
    client: 'Radhey Direct',
    category: 'SaaS',
    categories: ['SaaS'],
    year: '2024',
    role: 'Product Architecture & Multi-App Engineering',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    description: 'A HoReCa B2B procurement suite connecting commercial kitchens, wholesale vendors, and central operations admins across dedicated role-based applications.',
    challenge: 'Commercial kitchens relied on manual phone and messaging workflows for daily stock orders, leading to frequent fulfillment discrepancies and delayed coordination.',
    solution: 'Built interconnected Kitchen, Vendor, and Admin applications with structured ordering catalogs, dispatch status tracking, and centralized inventory oversight.',
    results: [
      'TODO: Quantify order accuracy improvement with operations team',
      'TODO: Add active kitchen & vendor onboarding count',
    ],
    cover: '/placeholders/radhey-direct-cover.svg',
    gallery: [
      '/placeholders/radhey-direct-detail-1.svg',
      '/placeholders/radhey-direct-detail-2.svg',
    ],
    liveUrl: 'TODO: Private B2B application suite',
  },
  {
    slug: 'shabari-naturals',
    title: 'Shabari Naturals',
    subtitle: 'Direct-to-consumer Shopify e-commerce store',
    client: 'Shabari Naturals',
    category: 'Shopify',
    categories: ['Shopify'],
    year: '2023',
    role: 'Shopify Store Architecture & CRO',
    stack: ['Shopify', 'Liquid', 'Tailwind CSS', 'JavaScript'],
    description: 'A custom Shopify storefront engineered for Shabari Naturals, built around clean product discovery, fast mobile browsing, and streamlined checkout.',
    challenge: 'The brand needed an authentic digital storefront that balanced storytelling around natural ingredients with rapid mobile shopping UX.',
    solution: 'Engineered a tailored Shopify theme with modular product sections, quick-add cart drawer, and optimized asset loading.',
    results: [
      'TODO: Confirm conversion rate benchmark post-launch',
      'TODO: Add verified AOV / repeat order summary',
    ],
    cover: '/placeholders/shabari-cover.svg',
    gallery: [
      '/placeholders/shabari-detail-1.svg',
    ],
    liveUrl: 'TODO: Add verified production URL',
  },
  {
    slug: 'sai-shree-hospital',
    title: 'Sai Shree Super Speciality Hospital',
    subtitle: 'Clinical emergency & super speciality hospital landing page',
    client: 'Sai Shree Super Speciality Hospital',
    category: 'Healthcare',
    categories: ['Healthcare', 'Web'],
    year: '2023',
    role: 'Frontend Engineering & UI/UX Design',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    description: 'A responsive, accessible healthcare landing page highlighting super speciality medical departments, emergency contact paths, and specialist consultation details.',
    challenge: 'Patients and families needed immediate clarity on speciality departments, emergency contact channels, and hospital location across mobile devices.',
    solution: 'Designed an accessibility-focused layout with clear emergency CTAs, scannable department cards, and fast mobile performance.',
    results: [
      'TODO: Add verified patient inquiry metric',
      'TODO: Add accessibility audit confirmation',
    ],
    cover: '/placeholders/sai-shree-cover.svg',
    gallery: [
      '/placeholders/sai-shree-detail-1.svg',
    ],
    liveUrl: 'TODO: Add verified production URL',
  },
]
