import React, { useRef, useState } from 'react'
import { SERVICES, type ServiceItem } from '@/data/services'
import { PillTag } from '@/components/common/PillTag'
import { MagneticButton } from '@/components/common/MagneticButton'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { ArrowUpRight, Check } from 'lucide-react'

export const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.service-card')
      if (cards.length === 0) return

      // Track active index on all screen sizes
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        })
      })

      // Apply sticky stacking scale-down scrub ONLY on desktop (lg+) where cards are sticky
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        if (prefersReduced) return
        cards.forEach((card, index) => {
          if (index < cards.length - 1) {
            gsap.to(card, {
              scrollTrigger: {
                trigger: card,
                start: 'top 15%',
                end: 'bottom 15%',
                scrub: true,
              },
              scale: 0.94 - (cards.length - 1 - index) * 0.01,
              opacity: 0.45,
              transformOrigin: 'top center',
            })
          }
        })
      })

      if (!prefersReduced && progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 1 / SERVICES.length },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 25%',
              end: 'bottom 80%',
              scrub: true,
            },
          }
        )
      }
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-bg-primary border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with Live Counter & Progress Bar (sticky on desktop lg+) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 lg:mb-20 pb-6 sm:pb-8 border-b border-white/[0.08] lg:sticky lg:top-20 bg-bg-primary/90 backdrop-blur-xl z-30 pt-2 sm:pt-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
              <span>[03 // CAPABILITIES & SERVICES]</span>
              <span className="w-8 h-[1px] bg-accent/40" />
            </div>
            <SplitHeading
              as="h2"
              type="words"
              className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight"
            >
              Crafted for high-growth ventures.
            </SplitHeading>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 min-w-[160px] sm:min-w-[180px]">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-text-secondary">SERVICE</span>
              <div className="flex items-baseline gap-1 font-display font-bold text-xl sm:text-2xl text-accent">
                <span>0{activeIndex + 1}</span>
                <span className="text-white/30 text-sm font-normal">/ 0{SERVICES.length}</span>
              </div>
            </div>
            <div className="w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-accent origin-left will-change-transform"
                style={{ transform: `scaleX(${(activeIndex + 1) / SERVICES.length})` }}
              />
            </div>
          </div>
        </div>

        {/* Service Cards: flowing stack on mobile/tablet, sticky stack on desktop lg+ */}
        <div className="space-y-6 sm:space-y-8 lg:space-y-20 relative">
          {SERVICES.map((service: ServiceItem, index: number) => (
            <div
              key={service.id}
              className="service-card lg:sticky lg:top-40 glass-panel p-6 sm:p-8 lg:p-14 rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#0A0A0A]/95 backdrop-blur-2xl shadow-2xl will-change-transform"
              style={{
                zIndex: index + 10,
              }}
              onMouseEnter={() => setCursor('link')}
              onMouseLeave={() => setCursor('default')}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-5 space-y-4 sm:space-y-5">
                  <div className="flex items-center flex-wrap gap-3 sm:gap-4">
                    <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-black text-accent">
                      {service.number}
                    </span>
                    <PillTag active={true}>{service.badge}</PillTag>
                  </div>

                  <h3 className="font-display font-black text-xl sm:text-3xl lg:text-4xl text-white leading-tight">
                    {service.title}
                  </h3>

                  <p className="font-mono text-xs text-accent tracking-wider uppercase">
                    {service.subtitle}
                  </p>

                  <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-1 sm:pt-2">
                    <a href="#contact">
                      <MagneticButton variant="outline" size="sm" className="gap-2">
                        <span>Inquire About {service.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6 sm:space-y-8 bg-white/[0.02] border border-white/[0.06] p-5 sm:p-7 lg:p-8 rounded-2xl">
                  <div>
                    <div className="text-[11px] font-mono tracking-widest text-white/40 uppercase mb-3 sm:mb-4">
                      [CORE ARCHITECTURE & CAPABILITIES]
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {service.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-text-primary"
                        >
                          <div className="w-4 h-4 rounded-full bg-accent/20 border border-accent/60 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 text-accent" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 sm:pt-6 border-t border-white/[0.08]">
                    <div className="text-[11px] font-mono tracking-widest text-white/40 uppercase mb-3">
                      [CLIENT DELIVERABLES]
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((item, dIdx) => (
                        <span
                          key={dIdx}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-text-secondary"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
