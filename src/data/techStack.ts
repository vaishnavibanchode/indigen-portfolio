export interface TechItem {
  name: string
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud' | 'Design' | 'Commerce'
  label: string
}

export const TECH_STACK: TechItem[] = [
  { name: 'React', category: 'Frontend', label: 'REACT 19' },
  { name: 'Next.js', category: 'Frontend', label: 'NEXT.JS 15' },
  { name: 'TypeScript', category: 'Frontend', label: 'TYPESCRIPT' },
  { name: 'Shopify', category: 'Commerce', label: 'SHOPIFY PLUS' },
  { name: 'Node.js', category: 'Backend', label: 'NODE.JS' },
  { name: 'PostgreSQL', category: 'Database', label: 'POSTGRESQL' },
  { name: 'Tailwind CSS', category: 'Frontend', label: 'TAILWIND' },
  { name: 'GSAP', category: 'Frontend', label: 'GSAP MOTION' },
  { name: 'Three.js', category: 'Frontend', label: 'THREE.JS / WEBGL' },
  { name: 'Docker', category: 'Cloud', label: 'DOCKER' },
  { name: 'Python', category: 'Backend', label: 'PYTHON / AI' },
  { name: 'Figma', category: 'Design', label: 'FIGMA' },
  { name: 'Prisma', category: 'Database', label: 'PRISMA ORM' },
  { name: 'GraphQL', category: 'Backend', label: 'GRAPHQL' },
  { name: 'AWS', category: 'Cloud', label: 'AMAZON WEB SERVICES' },
  { name: 'Redis', category: 'Database', label: 'REDIS CACHING' },
]
