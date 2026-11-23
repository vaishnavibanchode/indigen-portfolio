import React, { useRef, useEffect } from 'react'
import { setCursor } from '@/components/common/CustomCursor'
import { Search, PenTool, Terminal, Rocket, LifeBuoy } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ProcessStep {
  number: string
  phase: string
  title: string
  timeline: string
  description: string
  deliverable: string
  icon: React.ElementType
}

const STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'DISCOVERY',
    title: 'Audit & Technical Specification',
    timeline: 'Week 1',
    description: 'We deep dive into your business bottlenecks, technical debt, and revenue targets to define a clear architectural blueprint and roadmap.',
    deliverable: 'Technical Architecture Plan & Scope Doc',
    icon: Search,
  },
  {
    number: '02',
    phase: 'DESIGN',
    title: 'Interface Prototyping & UX Systems',
    timeline: 'Weeks 2–3',
    description: 'Creation of bespoke, high-fidelity Figma components, motion choreography specifications, and responsive UI layouts.',
    deliverable: 'Figma Design System & Interactive Prototype',
    icon: PenTool,
  },
  {
    number: '03',
    phase: 'DEVELOP',
    title: 'Full-Stack Engineering & Micro-Interactions',
    timeline: 'Weeks 3–6',
    description: 'Clean TypeScript frontend (Next.js/React) paired with robust APIs and databases. 60fps animations, accessible DOM, and zero lint warnings.',
    deliverable: 'Staging Environment & CI/CD Pipeline',
    icon: Terminal,
  },
  {
    number: '04',
    phase: 'DEPLOY',
    title: 'QA, Speed Optimization & Production Launch',
    timeline: 'Week 7',
    description: 'Rigorous cross-browser testing, Core Web Vitals audit (Lighthouse 90+), SSL security checks, and zero-downtime DNS deployment.',
    deliverable: 'Live Production URL & Cloud Infrastructure',
    icon: Rocket,
  },
  {
    number: '05',
    phase: 'SUPPORT',
    title: 'Post-Launch Iteration & Scaled Growth',
    timeline: 'Ongoing',
    description: 'Dedicated engineering hours, conversion rate telemetry, bug fixes, feature expansion, and continuous performance monitoring.',
    deliverable: 'Monthly Performance Reports & Feature Sprints',
    icon: LifeBuoy,
  },
]

export const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGLineElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate vertical line draw on scroll
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 60%',
              end: 'bottom 85%',
              scrub: 0.5,
            },
          }
        )
      }

      // Step cards staggered slide-in
      const steps = gsap.utils.toArray<HTMLElement>('.process-node')
      steps.forEach((step) => {
        gsap.from(step, {
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
          },
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative py-28 sm:py-36 bg-[#030303] overflow-hidden border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="space-y-4 max-w-3xl mb-20">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[04 // EXECUTION PROTOCOL]</span>
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
            Predictable delivery.{' '}
            <span className="text-accent underline decoration-accent/40 underline-offset-8">
              Zero guesswork.
            </span>
          </h2>

          <p className="text-text-secondary text-base sm:text-lg leading-relaxed pt-2">
            Our structured 5-step engineering pipeline ensures on-time deployment and uncompromising software craftsmanship.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative pl-6 sm:pl-16">
          {/* Vertical SVG drawing line */}
          <div className="absolute left-6 sm:left-12 top-0 bottom-0 w-[2px]">
            <svg className="w-full h-full overflow-visible">
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="100%"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <line
                ref={lineRef}
                x1="1"
                y1="0"
                x2="1"
                y2="100%"
                stroke="#FF5A1F"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
            </svg>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-16 sm:space-y-24">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="process-node relative flex flex-col md:flex-row md:items-start gap-6 sm:gap-12 pl-8 sm:pl-12"
                  onMouseEnter={() => setCursor('link')}
                  onMouseLeave={() => setCursor('default')}
                >
                  {/* Pin Node on the line */}
                  <div className="absolute -left-6 sm:-left-12 top-1.5 -translate-x-1/2 w-6 h-6 rounded-full bg-bg-primary border-2 border-accent flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
                  </div>

                  {/* Node Content Card */}
                  <div className="glass-card flex-1 p-6 sm:p-10 rounded-2xl relative overflow-hidden group">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-2xl sm:text-3xl font-bold text-accent">
                          {step.number}
                        </span>
                        <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-text-secondary tracking-widest uppercase">
                          {step.phase}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                        <Icon className="w-4 h-4 text-accent" />
                        <span>{step.timeline}</span>
                      </div>
                    </div>

                    <div className="pt-6 space-y-3">
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-accent transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center gap-2 text-xs font-mono text-white/70">
                      <span className="text-accent">DELIVERABLE:</span>
                      <span>{step.deliverable}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
