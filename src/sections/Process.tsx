import React, { useRef } from 'react'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { Search, PenTool, Terminal, Rocket, LifeBuoy } from 'lucide-react'

interface ProcessStep {
  number: string
  phase: string
  title: string
  stageTag: string
  description: string
  deliverable: string
  icon: React.ElementType
}

const STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'DISCOVER',
    title: 'Audit & Technical Specification',
    stageTag: 'Phase 01',
    description: 'We examine business bottlenecks, user journeys, and system requirements to define a concrete architectural blueprint.',
    deliverable: 'Technical Architecture Plan & Scope Doc',
    icon: Search,
  },
  {
    number: '02',
    phase: 'DESIGN',
    title: 'Interface Prototyping & UX Systems',
    stageTag: 'Phase 02',
    description: 'Creation of bespoke Figma design tokens, motion choreography notes, and responsive layouts tailored to your brand.',
    deliverable: 'Figma Design System & Interactive Prototype',
    icon: PenTool,
  },
  {
    number: '03',
    phase: 'DEVELOP',
    title: 'Full-Stack Engineering & Motion',
    stageTag: 'Phase 03',
    description: 'Clean TypeScript frontend paired with resilient APIs and databases. Accessible DOM, smooth motion, and strict code quality.',
    deliverable: 'Staging Environment & Source Code',
    icon: Terminal,
  },
  {
    number: '04',
    phase: 'DEPLOY',
    title: 'QA, Speed Tuning & Production Launch',
    stageTag: 'Phase 04',
    description: 'Cross-device testing, asset optimization, SSL security checks, and clean DNS rollout into live production.',
    deliverable: 'Live Production Deployment & Checklist',
    icon: Rocket,
  },
  {
    number: '05',
    phase: 'SUPPORT',
    title: 'Post-Launch Iteration & Maintenance',
    stageTag: 'Phase 05',
    description: 'Ongoing technical support, feature iterations, dependency updates, and reliability monitoring as your traffic grows.',
    deliverable: 'Ongoing Maintenance & Feature Sprints',
    icon: LifeBuoy,
  },
]

export const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGLineElement>(null)
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (prefersReduced) {
        if (lineRef.current) {
          lineRef.current.style.strokeDashoffset = '0'
        }
        return
      }

      if (lineRef.current && timelineRef.current) {
        const lineHeight = timelineRef.current.offsetHeight || 1600
        lineRef.current.setAttribute('stroke-dasharray', `${lineHeight}`)
        lineRef.current.setAttribute('stroke-dashoffset', `${lineHeight}`)

        gsap.to(lineRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 65%',
            end: 'bottom 80%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        })
      }

      const steps = gsap.utils.toArray<HTMLElement>('.process-node')
      steps.forEach((step) => {
        gsap.from(step, {
          scrollTrigger: {
            trigger: step,
            start: 'top 84%',
            once: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
      })
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-[#030303] overflow-hidden border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="space-y-4 max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[05 // EXECUTION PROTOCOL]</span>
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>

          <SplitHeading
            as="h2"
            type="words"
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight"
          >
            Predictable delivery.{' '}
            <span className="text-accent underline decoration-accent/40 underline-offset-8">
              Zero guesswork.
            </span>
          </SplitHeading>

          <p className="text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed pt-2">
            Our structured five-stage engineering pipeline from initial discovery to ongoing production support.
          </p>
        </div>

        {/* Process Timeline */}
        <div ref={timelineRef} className="relative pl-4 sm:pl-12 md:pl-16">
          {/* Vertical SVG drawing line */}
          <div className="absolute left-3 sm:left-8 md:left-12 top-0 bottom-0 w-[2px]" aria-hidden="true">
            <svg className="w-full h-full overflow-visible">
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="100%"
                stroke="rgba(255,255,255,0.12)"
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
              />
            </svg>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-8 sm:space-y-14 lg:space-y-20">
            {STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="process-node relative flex flex-col md:flex-row md:items-start gap-4 sm:gap-8 pl-6 sm:pl-10 md:pl-12 will-change-transform"
                  onMouseEnter={() => setCursor('link')}
                  onMouseLeave={() => setCursor('default')}
                >
                  {/* Pin Node on the line */}
                  <div className="absolute -left-[3px] sm:-left-[15px] md:-left-[15px] top-5 -translate-x-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-bg-primary border-2 border-accent flex items-center justify-center">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-ping" />
                  </div>

                  {/* Node Content Card */}
                  <div className="glass-card flex-1 p-5 sm:p-8 lg:p-10 rounded-2xl relative overflow-hidden group">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-2xl sm:text-3xl font-bold text-accent">
                          {step.number}
                        </span>
                        <span className="font-mono text-[11px] sm:text-xs px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-text-secondary tracking-widest uppercase">
                          {step.phase}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                        <Icon className="w-4 h-4 text-accent" />
                        <span>{step.stageTag}</span>
                      </div>
                    </div>

                    <div className="pt-4 sm:pt-6 space-y-2.5 sm:space-y-3">
                      <h3 className="font-display font-bold text-lg sm:text-xl lg:text-2xl text-white group-hover:text-accent transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-5 sm:mt-6 pt-4 border-t border-white/[0.05] flex flex-wrap items-center gap-2 text-xs font-mono text-white/70">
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
