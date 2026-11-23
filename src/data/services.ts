export interface ServiceItem {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  features: string[]
  deliverables: string[]
  badge: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'shopify',
    number: '01',
    title: 'Shopify & E-commerce',
    subtitle: 'High-converting storefronts built for scale',
    description: 'Custom Shopify Plus themes, headless commerce setups, and checkout optimizations that maximize conversion rate and customer lifetime value.',
    features: ['Custom Liquid & Hydrogen Storefronts', 'Conversion Rate Optimization (CRO)', 'Payment Gateway & Logistics Integrations', 'ERP & Inventory Sync'],
    deliverables: ['Custom Store Theme', 'Speed 90+ Mobile', 'Analytics & Meta Pixel Setup'],
    badge: 'COMMERCE',
  },
  {
    id: 'web-apps',
    number: '02',
    title: 'Websites & Web Apps',
    subtitle: 'High-performance React & Next.js platforms',
    description: 'Awwwards-tier visual storytelling backed by bulletproof frontend architecture. Fast, SEO-dominant, and engineered for brand authority.',
    features: ['Next.js App Router & SSR/SSG', 'Motion & Micro-interactions (GSAP/Framer)', 'Headless CMS (Sanity, Strapi)', 'Technical SEO & Core Web Vitals'],
    deliverables: ['Production Next.js Codebase', 'Lighthouse 90+ Score', 'CMS Training Manual'],
    badge: 'ENGINEERING',
  },
  {
    id: 'crm-tools',
    number: '03',
    title: 'CRM & Internal Tools',
    subtitle: 'Replace spreadsheets with custom workflows',
    description: 'Custom operational software, admin dashboards, and pipeline trackers tailored specifically to your organization’s operational DNA.',
    features: ['Custom Role-based Access & Auth', 'Real-time Dashboards & Data Tables', 'Automated Lead & Deal Pipelines', 'WhatsApp & Email Notification Engines'],
    deliverables: ['Custom Admin Portal', 'Database Schema (Postgres)', 'API Documentation'],
    badge: 'OPERATIONS',
  },
  {
    id: 'mobile-apps',
    number: '04',
    title: 'Mobile Apps',
    subtitle: 'Cross-platform iOS & Android experiences',
    description: 'Intuitive mobile applications crafted with React Native and Flutter. Native speed, offline capabilities, and delightful touch physics.',
    features: ['iOS & Android App Store Readiness', 'Push Notifications & Deep Linking', 'Offline-First Local Storage', 'Biometric & Secure Auth'],
    deliverables: ['Store-ready Build Artifacts', 'Figma Mobile Design System', 'API Integration SDK'],
    badge: 'MOBILE',
  },
  {
    id: 'saas-ai',
    number: '05',
    title: 'SaaS & AI Products',
    subtitle: 'From prototype to scalable subscription software',
    description: 'End-to-end SaaS engineering: multi-tenant databases, Stripe/Razorpay billing, and autonomous AI agents designed to unlock exponential leverage.',
    features: ['Multi-tenant Cloud Architecture', 'Recurring Billing & Subscription Engine', 'Custom LLM Agents & Semantic Search', 'Scalable Docker & Cloud Deployment'],
    deliverables: ['MVP in 6-8 Weeks', 'Stripe Billing Logic', 'Vector DB & Agent Pipelines'],
    badge: 'INNOVATION',
  },
  {
    id: 'ui-ux-design',
    number: '06',
    title: 'UI/UX & Brand Design',
    subtitle: 'Systematic visual identity and interface design',
    description: 'We craft comprehensive design systems, component libraries, and interactive prototypes that align emotional appeal with usability.',
    features: ['Design Systems & Token Architecture', 'High-Fidelity Interactive Prototypes', 'Brand Strategy & Typography Guides', 'User Research & Journey Mapping'],
    deliverables: ['Figma Master Component File', 'Interactive Prototype', 'Style & Brand Asset Pack'],
    badge: 'CREATIVE',
  },
  {
    id: 'digital-marketing',
    number: '07',
    title: 'Digital Marketing & Growth',
    subtitle: 'Data-driven customer acquisition pipelines',
    description: 'Performance marketing, search dominance, and conversion funnels that systematically convert traffic into high-margin revenue.',
    features: ['Paid Ad Campaigns (Google & Meta)', 'Search Engine Optimization (SEO)', 'Lead Funnels & Automated Drip Nurturing', 'Full-Funnel Attribution Analytics'],
    deliverables: ['Weekly Performance Dashboards', 'Creative Ad Assets', 'Optimized Landing Pages'],
    badge: 'GROWTH',
  },
]
