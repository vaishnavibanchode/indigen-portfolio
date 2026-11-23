import React, { useRef, useEffect } from 'react'
import { GridOverlay } from '@/components/common/GridOverlay'
import { setCursor } from '@/components/common/CustomCursor'
import { AlertCircle, Gauge, ShoppingCart, Cpu, TrendingDown } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ProblemItem {
  number: string
  title: string
  problemText: string
  impact: string
  icon: React.ElementType
}

const PROBLEMS: ProblemItem[] = [
  {
    number: '01',
    title: 'Slow, Outdated Website',
    problemText: 'Your site takes 5+ seconds to load, breaks on smartphones, and communicates the design standards of 2014.',
    impact: 'Users bounce within 3 seconds, damaging credibility and giving market share to modern competitors.',
    icon: Gauge,
  },
  {
    number: '02',
    title: "Store That Doesn't Convert",
    problemText: 'High visitor traffic from ads or organic search that completely vanishes at the product or checkout pages.',
    impact: 'Wasted marketing expenditure, abandoned carts, and low repeat purchases due to friction.',
    icon: ShoppingCart,
  },
  {
    number: '03',
    title: 'Manual Work & No CRM Automation',
    problemText: 'Customer leads, client follow-ups, and order data are tracked across fragile WhatsApp chats and Excel sheets.',
    impact: 'Missed inquiries, zero automated follow-up nurture, and human error limiting revenue ceiling.',
    icon: Cpu,
  },
  {
    number: '04',
    title: 'No Product or App to Scale',
    problemText: 'Stuck selling one-off service hours instead of a recurring SaaS product, mobile client portal, or custom software.',
    impact: 'Revenue linearly tied to headcount; unable to scale enterprise valuations or operations.',
    icon: TrendingDown,
  },
]

export const Problem: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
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

      // Staggered scale + blur reveal for the 2x2 cards
      const cards = cardsRef.current?.children
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          {
            scale: 0.9,
            opacity: 0,
            filter: 'blur(12px)',
            y: 40,
          },
          {
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
            },
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: 'power3.out',
          }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="problem"
      ref={containerRef}
      className="relative py-28 sm:py-36 bg-bg-primary overflow-hidden border-t border-white/[0.08]"
    >
      <GridOverlay columns={4} showLabels={false} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div ref={headerRef} className="space-y-4 max-w-3xl mb-16 sm:mb-20">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[01 // THE CHALLENGE]</span>
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
            Your business is online.{' '}
            <span className="text-accent underline decoration-accent/40 underline-offset-8">
              Is it working?
            </span>
          </h2>

          <p className="text-text-secondary text-base sm:text-lg leading-relaxed pt-2">
            Most digital presences are passive brochures that drain capital. Here are the 4 fundamental breakdowns we diagnose and resolve daily.
          </p>
        </div>

        {/* 2x2 Frosted Glass Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {PROBLEMS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.number}
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={() => setCursor('default')}
                className="glass-card group p-8 sm:p-10 rounded-2xl relative overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle orange accent glow on card hover */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/15 transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Top Bar: Number & Icon */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                    <span className="font-mono text-xs text-accent font-semibold tracking-widest">
                      [{item.number} // RISK]
                    </span>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-accent/40 group-hover:text-accent transition-colors">
                      <Icon className="w-5 h-5 text-white/70 group-hover:text-accent" />
                    </div>
                  </div>

                  {/* Title & Issue Description */}
                  <div className="pt-6 space-y-3">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                      {item.problemText}
                    </p>
                  </div>
                </div>

                {/* Bottom Impact Box */}
                <div className="mt-8 pt-4 border-t border-white/[0.05] flex items-start gap-2.5 text-xs font-mono text-white/50">
                  <AlertCircle className="w-4 h-4 text-accent/80 shrink-0 mt-0.5" />
                  <span className="leading-snug">{item.impact}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
