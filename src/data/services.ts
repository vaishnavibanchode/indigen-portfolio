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
    description: 'Custom Shopify themes, headless commerce setups, and checkout optimizations crafted to elevate conversion and customer retention.',
    features: ['Custom Liquid & Hydrogen Storefronts', 'Conversion Rate Optimization (CRO)', 'Payment Gateway & Logistics Integrations', 'ERP & Inventory Sync'],
    deliverables: ['Custom Store Theme', 'Mobile-First Checkout', 'Analytics & Pixel Setup'],
    badge: 'COMMERCE',
  },
  {
    id: 'web-apps',
    number: '02',
    title: 'Websites & Web Apps',
    subtitle: 'High-performance React & Next.js platforms',
    description: 'Editorial-grade visual storytelling backed by resilient frontend architecture. Fast, accessible, and engineered for brand authority.',
    features: ['Next.js App Router & SSR/SSG', 'Motion & Micro-interactions (GSAP/Motion)', 'Headless CMS (Sanity, Strapi)', 'Technical SEO & Core Web Vitals'],
    deliverables: ['Production React / Next.js Codebase', 'SEO & Schema Markup', 'CMS Training Manual'],
    badge: 'ENGINEERING',
  },
  {
    id: 'crm-tools',
    number: '03',
    title: 'CRM & Internal Tools',
    subtitle: 'Replace spreadsheets with custom workflows',
    description: 'Custom operational software, admin dashboards, and pipeline trackers tailored specifically to your organization’s workflows.',
    features: ['Custom Role-based Access & Auth', 'Real-time Dashboards & Data Tables', 'Automated Lead & Deal Pipelines', 'WhatsApp & Email Notification Engines'],
    deliverables: ['Custom Admin Portal', 'Relational Database Schema', 'API Documentation'],
    badge: 'OPERATIONS',
  },
  {
    id: 'mobile-apps',
    number: '04',
    title: 'Mobile Apps',
    subtitle: 'Cross-platform iOS & Android experiences',
    description: 'Intuitive mobile applications built for iOS and Android with smooth touch physics, push workflows, and offline-capable state.',
    features: ['iOS & Android Store Readiness', 'Push Notifications & Deep Linking', 'Offline-First Local Storage', 'Biometric & Secure Auth'],
    deliverables: ['Store-Ready App Builds', 'Mobile Design System', 'Backend Integration SDK'],
    badge: 'MOBILE',
  },
  {
    id: 'saas-ai',
    number: '05',
    title: 'SaaS & AI Products',
    subtitle: 'From prototype to scalable subscription software',
    description: 'End-to-end SaaS engineering: multi-tenant databases, subscription billing, and practical AI integrations built for real leverage.',
    features: ['Multi-tenant Cloud Architecture', 'Recurring Billing & Subscription Engine', 'Custom LLM Agents & Semantic Search', 'Containerized Cloud Deployment'],
    deliverables: ['Production MVP Architecture', 'Subscription Billing Logic', 'AI Workflow Pipelines'],
    badge: 'INNOVATION',
  },
  {
    id: 'ui-ux-design',
    number: '06',
    title: 'UI/UX & Brand Design',
    subtitle: 'Systematic visual identity and interface design',
    description: 'Comprehensive design systems, component libraries, and interactive prototypes that align emotional craft with clarity.',
    features: ['Design Systems & Token Architecture', 'High-Fidelity Interactive Prototypes', 'Brand Strategy & Typography Guides', 'User Research & Journey Mapping'],
    deliverables: ['Figma Master Component File', 'Interactive Prototype', 'Brand Guidelines Pack'],
    badge: 'CREATIVE',
  },
  {
    id: 'digital-marketing',
    number: '07',
    title: 'Digital Marketing',
    subtitle: 'Structured customer acquisition pipelines',
    description: 'Performance campaigns, search visibility, and conversion landing pages designed to turn traffic into qualified pipeline.',
    features: ['Paid Search & Social Campaigns', 'Technical Search Optimization (SEO)', 'Lead Funnels & Automated Nurturing', 'Full-Funnel Attribution Tracking'],
    deliverables: ['Campaign Reporting Setup', 'Creative Ad Variants', 'Dedicated Landing Pages'],
    badge: 'GROWTH',
  },
]
