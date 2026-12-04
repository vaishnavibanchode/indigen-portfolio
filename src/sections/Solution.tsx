import React, { useRef } from 'react'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { CheckCircle2 } from 'lucide-react'

interface SolutionStep {
  number: string
  title: string
  action: string
  description: string
  outcome: string
}

const SOLUTIONS: SolutionStep[] = [
  {
    number: '01',
    title: 'Strategy',
    action: 'Diagnostic & Architecture',
    description: 'Audit conversion bottlenecks, define user journeys, and lock the technical roadmap before a single component is built.',
    outcome: 'Clear architecture & scope',
  },
  {
    number: '02',
    title: 'Build',
    action: 'Engineering & Interface',
    description: 'Design-forward interfaces engineered with React, Next.js, or Shopify—responsive, accessible, and fast.',
    outcome: 'Production-ready software',
  },
  {
    number: '03',
    title: 'Automate',
    action: 'Internal Tooling & CRM',
    description: 'Connect sales pipelines, vendor portals, and customer notifications through bespoke CRMs and automated workflows.',
    outcome: 'Streamlined team operations',
  },
  {
    number: '04',
    title: 'Grow',
    action: 'Scale & Continuous Iteration',
    description: 'Refine acquisition funnels, launch new product capabilities, and support ongoing engineering evolution.',
    outcome: 'Compounding digital leverage',
  },
]

export const Solution: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (prefersReduced) return

      if (bodyRef.current) {
        gsap.from(bodyRef.current, {
          scrollTrigger: {
            trigger: bodyRef.current,
            start: 'top 85%',
            once: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
        })
      }

      const cols = columnsRef.current?.children
      if (cols && cols.length > 0) {
        gsap.from(cols, {
          scrollTrigger: {
            trigger: columnsRef.current,
            start: 'top 78%',
            once: true,
          },
          y: 36,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
        })
      }

      const dividers = gsap.utils.toArray<HTMLElement>('.solution-divider')
      if (dividers.length > 0) {
        gsap.from(dividers, {
          scrollTrigger: {
            trigger: columnsRef.current,
            start: 'top 78%',
            once: true,
          },
          scaleY: 0,
          transformOrigin: 'top',
          stagger: 0.12,
          duration: 0.85,
          ease: 'power3.out',
        })
      }
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  return (
    <section
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-[#040404] overflow-hidden border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl mb-12 sm:mb-16 lg:mb-20">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[02 // THE FORMULA]</span>
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>

          <SplitHeading
            as="h2"
            type="words"
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight"
          >
            Our solution: growth by design,{' '}
            <span className="text-accent underline decoration-accent/40 underline-offset-8">
              not by chance.
            </span>
          </SplitHeading>

          <p
            ref={bodyRef}
            className="text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed pt-2"
          >
            A four-stage execution framework built to turn digital touchpoints into dependable systems.
          </p>
        </div>

        {/* 4 Numbered Columns (1-col mobile, 2x2 tablet, 4-col desktop) */}
        <div
          ref={columnsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-white/[0.12]"
        >
          {SOLUTIONS.map((step, idx) => (
            <div
              key={step.number}
              onMouseEnter={() => setCursor('link')}
              onMouseLeave={() => setCursor('default')}
              className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between group hover:bg-white/[0.015] transition-colors duration-300 relative ${
                idx !== 0 ? 'border-t border-white/[0.12]' : ''
              } ${idx < 2 ? 'md:border-t-0' : 'md:border-t md:border-white/[0.12]'} lg:border-t-0`}
            >
              {/* Thin animated vertical divider */}
              {idx !== 0 && (
                <div
                  aria-hidden="true"
                  className="solution-divider hidden lg:block absolute left-0 top-0 bottom-0 w-[1px] bg-white/[0.12]"
                />
              )}
              {idx % 2 !== 0 && (
                <div
                  aria-hidden="true"
                  className="solution-divider hidden md:block lg:hidden absolute left-0 top-0 bottom-0 w-[1px] bg-white/[0.12]"
                />
              )}

              <div className="w-8 h-[2px] bg-white/20 group-hover:bg-accent group-hover:w-16 transition-all duration-300 mb-6 sm:mb-8" />

              <div>
                <div className="font-mono text-3xl sm:text-4xl font-bold text-accent/85 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                  {step.number}
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-3 sm:mt-4 mb-1">
                  {step.title}
                </h3>

                <div className="font-mono text-xs text-text-secondary uppercase tracking-wider mb-3 sm:mb-4">
                  {step.action}
                </div>

                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-5 sm:pt-6 border-t border-white/[0.05] flex items-center gap-2 text-xs font-mono text-white/60 group-hover:text-white transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>{step.outcome}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
