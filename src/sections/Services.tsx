import React, { useRef, useEffect, useState } from 'react'
import { SERVICES, type ServiceItem } from '@/data/services'
import { PillTag } from '@/components/common/PillTag'
import { MagneticButton } from '@/components/common/MagneticButton'
import { setCursor } from '@/components/common/CustomCursor'
import { ArrowUpRight, Check } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Sticky card stacking effect
      const cards = gsap.utils.toArray<HTMLElement>('.service-card')

      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 15%',
              end: 'bottom 15%',
              scrub: true,
              onEnter: () => setActiveIndex(index),
              onEnterBack: () => setActiveIndex(index),
            },
            scale: 0.94 - (cards.length - 1 - index) * 0.015,
            opacity: 0.4,
            filter: 'blur(4px)',
            transformOrigin: 'top center',
          })
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative py-28 sm:py-36 bg-bg-primary border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Sticky Header with Live Counter & Progress */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-8 border-b border-white/[0.08] sticky top-20 bg-bg-primary/90 backdrop-blur-xl z-30 pt-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
              <span>[03 // CAPABILITIES & SERVICES]</span>
              <span className="w-8 h-[1px] bg-accent/40" />
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
              Crafted for high-growth ventures.
            </h2>
          </div>

          {/* Active Service Counter */}
          <div className="flex items-center gap-4">
            <div className="font-mono text-xs text-text-secondary">
              SERVICE PROGRESS
            </div>
            <div className="flex items-baseline gap-1 font-display font-bold text-2xl text-accent">
              <span>0{activeIndex + 1}</span>
              <span className="text-white/30 text-sm font-normal">/ 0{SERVICES.length}</span>
            </div>
          </div>
        </div>

        {/* Stacked Sticky Service Cards */}
        <div className="space-y-12 sm:space-y-20 relative">
          {SERVICES.map((service: ServiceItem, index: number) => (
            <div
              key={service.id}
              className="service-card sticky top-32 glass-panel p-8 sm:p-12 md:p-16 rounded-3xl border border-white/[0.12] bg-[#0A0A0A]/95 backdrop-blur-2xl shadow-2xl transition-all duration-300"
              style={{
                zIndex: index + 10,
              }}
              onMouseEnter={() => setCursor('link')}
              onMouseLeave={() => setCursor('default')}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Col: Number, Badge, Title */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-4xl sm:text-5xl font-black text-accent">
                      {service.number}
                    </span>
                    <PillTag active={true}>{service.badge}</PillTag>
                  </div>

                  <h3 className="font-display font-black text-2xl sm:text-4xl text-white leading-tight">
                    {service.title}
                  </h3>

                  <p className="font-mono text-xs text-accent tracking-wider uppercase">
                    {service.subtitle}
                  </p>

                  <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <a href="#contact">
                      <MagneticButton variant="outline" size="sm" className="gap-2">
                        <span>Inquire About {service.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                    </a>
                  </div>
                </div>

                {/* Right Col: Features & Deliverables */}
                <div className="lg:col-span-7 space-y-8 bg-white/[0.02] border border-white/[0.06] p-6 sm:p-8 rounded-2xl">
                  {/* Features Matrix */}
                  <div>
                    <div className="text-[11px] font-mono tracking-widest text-white/40 uppercase mb-4">
                      [CORE ARCHITECTURE & CAPABILITIES]
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                  {/* Deliverables tags */}
                  <div className="pt-6 border-t border-white/[0.08]">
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
