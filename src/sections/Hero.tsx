import React, { useState, useRef, useEffect, Suspense, lazy } from 'react'
import { CanvasFallback } from '@/components/canvas/CanvasFallback'
import { PillTag } from '@/components/common/PillTag'
import { GridOverlay } from '@/components/common/GridOverlay'
import { IndigenLogo } from '@/components/common/IndigenLogo'
import { setCursor } from '@/lib/cursor'
import { gsap, useGSAP } from '@/lib/gsap'
import { useIsMobile, usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { ArrowDownRight, Sparkles } from 'lucide-react'

const LazyHeroCanvas = lazy(() => import('@/components/canvas/HeroCanvas'))

interface FloatingBadge {
  id: string
  label: string
  desc: string
  top: string
  left: string
  gridCellIndex: number
  tooltipAlign?: 'center' | 'left' | 'right'
}

const BADGES: FloatingBadge[] = [
  {
    id: 'shopify',
    label: '[shopify]',
    desc: 'High-conversion D2C stores & custom Shopify architecture',
    top: '22%',
    left: '14%',
    gridCellIndex: 0,
    tooltipAlign: 'left',
  },
  {
    id: 'websites',
    label: '[websites]',
    desc: 'Bespoke React & Next.js platforms engineered for speed',
    top: '24%',
    left: '82%',
    gridCellIndex: 3,
    tooltipAlign: 'right',
  },
  {
    id: 'crm',
    label: '[crm]',
    desc: 'Tailored ERP & internal operations tooling for teams',
    top: '48%',
    left: '9%',
    gridCellIndex: 0,
    tooltipAlign: 'left',
  },
  {
    id: 'mobile apps',
    label: '[mobile apps]',
    desc: 'Cross-platform iOS & Android mobile applications',
    top: '50%',
    left: '87%',
    gridCellIndex: 3,
    tooltipAlign: 'right',
  },
  {
    id: 'saas',
    label: '[saas]',
    desc: 'Scalable cloud architectures with multi-tenant databases',
    top: '74%',
    left: '18%',
    gridCellIndex: 1,
    tooltipAlign: 'center',
  },
  {
    id: 'ai',
    label: '[ai]',
    desc: 'Practical agentic workflows & LLM product integrations',
    top: '72%',
    left: '78%',
    gridCellIndex: 2,
    tooltipAlign: 'center',
  },
  {
    id: 'branding',
    label: '[branding]',
    desc: 'Visual identity systems, typography & UI design kits',
    top: '30%',
    left: '48%',
    gridCellIndex: 1,
    tooltipAlign: 'center',
  },
]

export const Hero: React.FC = () => {
  const [activeBadge, setActiveBadge] = useState<FloatingBadge | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const badgesRef = useRef<HTMLDivElement>(null)
  const pillsRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (prefersReduced) return

      const tl = gsap.timeline({ delay: 0.1 })

      if (wordmarkRef.current) {
        tl.from(wordmarkRef.current, {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
        })
      }

      if (taglineRef.current) {
        tl.from(
          taglineRef.current,
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        )
      }

      if (badgesRef.current?.children && window.innerWidth >= 1024) {
        tl.from(
          badgesRef.current.children,
          {
            scale: 0.88,
            opacity: 0,
            stagger: 0.05,
            duration: 0.5,
            ease: 'back.out(1.5)',
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
      }

      if (pillsRef.current?.children) {
        tl.from(
          pillsRef.current.children,
          {
            y: 12,
            opacity: 0,
            stagger: 0.07,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.25'
        )
      }
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  useEffect(() => {
    if (prefersReduced || isMobile) return

    const quickX = badgesRef.current
      ? gsap.quickTo(badgesRef.current, 'x', { duration: 0.8, ease: 'power2.out' })
      : null
    const quickY = badgesRef.current
      ? gsap.quickTo(badgesRef.current, 'y', { duration: 0.8, ease: 'power2.out' })
      : null

    const handleMouseMove = (e: MouseEvent) => {
      const xOffset = (e.clientX / window.innerWidth - 0.5) * 26
      const yOffset = (e.clientY / window.innerHeight - 0.5) * 26
      quickX?.(xOffset)
      quickY?.(yOffset)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [prefersReduced, isMobile])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 sm:pt-28 pb-8 sm:pb-14 overflow-hidden bg-bg-primary"
    >
      {/* 1px Grid Layer */}
      <GridOverlay columns={4} showLabels={true} />

      {/* Grid Box Highlight Layer when badge hovered (desktop) */}
      <div className="hidden lg:grid absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid-cols-4 pointer-events-none z-0">
        {[0, 1, 2, 3].map((cellIdx) => (
          <div
            key={cellIdx}
            className={`h-full transition-all duration-500 ${
              activeBadge && activeBadge.gridCellIndex === cellIdx
                ? 'bg-accent/[0.04] border-x border-accent/40 shadow-[inset_0_0_50px_rgba(255,90,31,0.1)]'
                : 'bg-transparent'
            }`}
          />
        ))}
      </div>

      {/* 3D Glass Centerpiece Layer (renders real WebGL 3D crystal on mobile, tablet & desktop) */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center -translate-y-6 sm:translate-y-0">
        <div className="w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]">
          {prefersReduced ? (
            <CanvasFallback />
          ) : (
            <Suspense fallback={<CanvasFallback />}>
              <LazyHeroCanvas />
            </Suspense>
          )}
        </div>
      </div>

      {/* Floating Interactive [bracketed] Labels on Desktop (lg+) */}
      <div ref={badgesRef} className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
        {BADGES.map((badge) => {
          const isActive = activeBadge?.id === badge.id
          const tooltipPosition =
            badge.tooltipAlign === 'left'
              ? 'left-0'
              : badge.tooltipAlign === 'right'
              ? 'right-0'
              : 'left-1/2 -translate-x-1/2'

          return (
            <div
              key={badge.id}
              style={{ top: badge.top, left: badge.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
            >
              <button
                type="button"
                onMouseEnter={() => {
                  setActiveBadge(badge)
                  setCursor('link')
                }}
                onMouseLeave={() => {
                  setActiveBadge(null)
                  setCursor('default')
                }}
                onFocus={() => setActiveBadge(badge)}
                onBlur={() => setActiveBadge(null)}
                aria-label={`${badge.id}: ${badge.desc}`}
                className={`px-3 py-1 rounded-full font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-colors duration-300 flex items-center gap-1.5 cursor-pointer select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                  isActive
                    ? 'bg-accent text-black font-semibold shadow-[0_0_20px_rgba(255,90,31,0.6)] scale-110 border border-accent'
                    : 'glass-pill text-white/80 hover:text-white border-white/20'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>{badge.label}</span>
              </button>

              {isActive && (
                <div
                  className={`absolute ${tooltipPosition} top-full mt-2.5 w-60 p-2.5 rounded-xl bg-black/90 border border-accent/40 backdrop-blur-xl shadow-2xl text-[11px] font-mono text-white/90 z-30`}
                >
                  <div className="flex items-center gap-1.5 text-accent text-[9px] uppercase tracking-widest pb-1 border-b border-white/10">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>CAPABILITY</span>
                  </div>
                  <p className="pt-1.5 leading-relaxed text-text-secondary">{badge.desc}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Top micro coordinates for Hero */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20 pt-2">
        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-widest text-white/45 uppercase">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-accent font-bold">[</span>
            <span>DIGITAL AGENCY // NASHIK</span>
            <span className="text-accent font-bold">]</span>
          </div>
          <div className="hidden sm:block">
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </div>

      {/* Center Hero Content (Indigen Wordmark Logo + Tagline + Mobile/Tablet Capability Strip) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto py-8 sm:py-12">
        <div className="overflow-hidden py-2">
          <h1
            ref={wordmarkRef}
            aria-label="Indigen Services"
            className="flex justify-center items-center select-none"
          >
            <IndigenLogo
              ariaLabel="Indigen"
              className="w-[74vw] sm:w-[68vw] max-w-[780px] h-auto text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
            />
          </h1>
        </div>

        <p
          ref={taglineRef}
          className="mt-4 sm:mt-8 text-sm sm:text-lg md:text-xl lg:text-2xl font-light text-text-secondary max-w-md sm:max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-2 sm:px-4"
        >
          We design and engineer <span className="text-white font-medium">websites</span>,{' '}
          <span className="text-white font-medium">apps</span>,{' '}
          <span className="text-accent font-medium">CRMs</span> and{' '}
          <span className="text-white font-medium">SaaS products</span> that grow your business.
        </p>

        {/* Clean, airy capability tags on Mobile & Tablet (< lg) */}
        <div className="lg:hidden mt-6 sm:mt-8 space-y-3 max-w-lg mx-auto">
          <div className="flex flex-wrap justify-center gap-x-2.5 gap-y-2">
            {BADGES.map((badge) => {
              const isSelected = activeBadge?.id === badge.id
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => setActiveBadge(isSelected ? null : badge)}
                  aria-pressed={isSelected}
                  className={`text-[10px] sm:text-xs font-mono px-2.5 py-1 rounded-full transition-colors duration-200 ${
                    isSelected
                      ? 'bg-accent text-black font-semibold border border-accent'
                      : 'bg-white/[0.03] border border-white/[0.1] text-white/65 hover:text-white'
                  }`}
                >
                  {badge.label}
                </button>
              )
            })}
          </div>

          {activeBadge && (
            <div className="mx-auto max-w-sm px-3.5 py-2 rounded-xl bg-black/85 border border-accent/35 backdrop-blur-md text-[11px] font-mono text-text-secondary">
              <span className="text-accent mr-1.5">{activeBadge.label}</span>
              <span>{activeBadge.desc}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Section Controls: 3 Pill Tags (Design / Development / Marketing) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-white/[0.08]">
          <div ref={pillsRef} className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
            <PillTag>Design</PillTag>
            <PillTag>Development</PillTag>
            <PillTag>Marketing</PillTag>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-mono text-white/50">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>NASHIK, INDIA // STUDIO</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-accent" />
          </div>
        </div>
      </div>
    </section>
  )
}
