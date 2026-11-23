import React, { useRef, useEffect } from 'react'
import { setCursor } from '@/components/common/CustomCursor'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SolutionStep {
  number: string
  title: string
  action: string
  description: string
  kpi: string
}

const SOLUTIONS: SolutionStep[] = [
  {
    number: '01',
    title: 'Strategy',
    action: 'Diagnostic & Architecture',
    description: 'We audit your bottlenecks, study the unit economics, and formulate a technical roadmap before writing a single line of code.',
    kpi: 'Clear Blueprint & KPI Matrix',
  },
  {
    number: '02',
    title: 'Build',
    action: 'Engineering & Interface',
    description: 'Awwwards-caliber visual design built with Next.js, React, or custom Shopify. 60fps animations, sub-second load times, and rock-solid SEO.',
    kpi: '90+ Lighthouse & Mobile-First',
  },
  {
    number: '03',
    title: 'Automate',
    action: 'Internal Tooling & CRM',
    description: 'We link your sales, support, and operations through bespoke CRMs and AI agent workflows that eliminate manual friction.',
    kpi: '70% Manual Work Eliminated',
  },
  {
    number: '04',
    title: 'Grow',
    action: 'Continuous Scale & Support',
    description: 'Ongoing technical iteration, conversion rate experiments, and dedicated engineering support to ensure you stay ahead.',
    kpi: 'Compound Revenue Expansion',
  },
]

export const Solution: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      // Column stagger and vertical border reveals
      const cols = columnsRef.current?.children
      if (cols) {
        gsap.from(cols, {
          scrollTrigger: {
            trigger: columnsRef.current,
            start: 'top 75%',
          },
          y: 50,
          opacity: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative py-28 sm:py-36 bg-[#040404] overflow-hidden border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="space-y-4 max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[02 // THE FORMULA]</span>
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
            Our solution: growth by design,{' '}
            <span className="text-accent underline decoration-accent/40 underline-offset-8">
              not by chance.
            </span>
          </h2>

          <p className="text-text-secondary text-base sm:text-lg leading-relaxed pt-2">
            A battle-tested four-step execution cycle that turns digital platforms into high-performing revenue engines.
          </p>
        </div>

        {/* 4 Numbered Columns with Thin Vertical Lines */}
        <div
          ref={columnsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-white/[0.08]"
        >
          {SOLUTIONS.map((step, idx) => (
            <div
              key={step.number}
              onMouseEnter={() => setCursor('link')}
              onMouseLeave={() => setCursor('default')}
              className={`p-8 sm:p-10 flex flex-col justify-between group hover:bg-white/[0.015] transition-colors duration-300 relative ${
                idx !== 0 ? 'lg:border-l border-white/[0.08]' : ''
              } ${idx % 2 !== 0 ? 'md:border-l lg:border-l-0 border-white/[0.08]' : ''} ${
                idx > 1 ? 'border-t md:border-t-0 border-white/[0.08]' : ''
              }`}
            >
              {/* Subtle top indicator bar */}
              <div className="w-8 h-[2px] bg-white/20 group-hover:bg-accent group-hover:w-16 transition-all duration-300 mb-8" />

              <div>
                {/* Number */}
                <div className="font-mono text-3xl sm:text-4xl font-bold text-accent/80 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                  {step.number}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-2xl text-white mt-4 mb-1">
                  {step.title}
                </h3>

                {/* Sub Action */}
                <div className="font-mono text-xs text-text-secondary uppercase tracking-wider mb-4">
                  {step.action}
                </div>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Bottom KPI pill */}
              <div className="pt-6 border-t border-white/[0.05] flex items-center gap-2 text-xs font-mono text-white/60 group-hover:text-white transition-colors">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                <span>{step.kpi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
