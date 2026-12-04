import React, { useRef } from 'react'
import { GridOverlay } from '@/components/common/GridOverlay'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { AlertCircle, Gauge, ShoppingCart, Cpu, TrendingDown } from 'lucide-react'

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
    title: 'Slow, outdated website',
    problemText: 'Your site feels sluggish on mobile, lacks modern clarity, and fails to reflect the real quality of your business.',
    impact: 'Visitors leave before reading your offer, handing credibility to sharper competitors.',
    icon: Gauge,
  },
  {
    number: '02',
    title: "Store that doesn't convert",
    problemText: 'Paid clicks and organic shoppers arrive at product pages, only to drop off inside cluttered carts and slow checkouts.',
    impact: 'Rising acquisition spend paired with abandoned carts and stalled repeat purchases.',
    icon: ShoppingCart,
  },
  {
    number: '03',
    title: 'Manual work with no CRM or automation',
    problemText: 'Leads, client follow-ups, and daily operations live inside scattered spreadsheets and chat threads.',
    impact: 'Missed inquiries, inconsistent follow-ups, and teams trapped doing repetitive manual updates.',
    icon: Cpu,
  },
  {
    number: '04',
    title: 'No product or app to scale',
    problemText: 'Operations depend entirely on manual fulfillment with no customer portal, mobile app, or SaaS workflow.',
    impact: 'Growth hits a hard ceiling whenever order volume or client demand rises.',
    icon: TrendingDown,
  },
]

export const Problem: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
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

      const cards = cardsRef.current?.children
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          {
            scale: 0.94,
            opacity: 0,
            y: 32,
          },
          {
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              once: true,
            },
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
          }
        )

        // Apply subtle parallax only on md+ 2-column layout
        const mm = gsap.matchMedia()
        mm.add('(min-width: 768px)', () => {
          Array.from(cards).forEach((card, index) => {
            if (index % 2 === 1) {
              gsap.to(card, {
                y: -16,
                ease: 'none',
                scrollTrigger: {
                  trigger: cardsRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              })
            }
          })
        })
      }
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  return (
    <section
      id="problem"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-bg-primary overflow-hidden border-t border-white/[0.08]"
    >
      <GridOverlay columns={4} showLabels={false} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-4 max-w-3xl mb-12 sm:mb-16 lg:mb-20">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[01 // THE CHALLENGE]</span>
            <span className="w-8 h-[1px] bg-accent/40" />
          </div>

          <SplitHeading
            as="h2"
            type="words"
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight"
          >
            Your business is online.{' '}
            <span className="text-accent underline decoration-accent/40 underline-offset-8">
              Is it working?
            </span>
          </SplitHeading>

          <p
            ref={bodyRef}
            className="text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed pt-2"
          >
            Most digital presences act like static brochures instead of growth systems. Here are the four breakdowns we solve.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8"
        >
          {PROBLEMS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.number}
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={() => setCursor('default')}
                className="glass-card group p-6 sm:p-8 lg:p-10 rounded-2xl relative overflow-hidden flex flex-col justify-between will-change-transform"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/15 transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between pb-5 sm:pb-6 border-b border-white/[0.08]">
                    <span className="font-mono text-xs text-accent font-semibold tracking-widest">
                      [{item.number} // FRICTION]
                    </span>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-accent/40 group-hover:text-accent transition-colors">
                      <Icon className="w-5 h-5 text-white/70 group-hover:text-accent" />
                    </div>
                  </div>

                  <div className="pt-5 sm:pt-6 space-y-3">
                    <h3 className="font-display font-bold text-lg sm:text-xl lg:text-2xl text-white group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                      {item.problemText}
                    </p>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8 pt-4 border-t border-white/[0.05] flex items-start gap-2.5 text-xs font-mono text-white/50">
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
