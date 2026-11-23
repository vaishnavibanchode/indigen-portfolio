import React, { useState, useRef, useEffect } from 'react'
import { HeroCanvas } from '@/components/canvas/HeroCanvas'
import { PillTag } from '@/components/common/PillTag'
import { GridOverlay } from '@/components/common/GridOverlay'
import { setCursor } from '@/components/common/CustomCursor'
import gsap from 'gsap'
import { ArrowDownRight, Sparkles } from 'lucide-react'

interface FloatingBadge {
  id: string
  label: string
  desc: string
  top: string
  left: string
  gridCellIndex: number
}

const BADGES: FloatingBadge[] = [
  {
    id: 'shopify',
    label: '[shopify]',
    desc: 'High-conversion D2C stores & headless Shopify architecture',
    top: '20%',
    left: '12%',
    gridCellIndex: 0,
  },
  {
    id: 'websites',
    label: '[websites]',
    desc: 'Bespoke Next.js & React platforms with award-winning UX',
    top: '26%',
    left: '78%',
    gridCellIndex: 3,
  },
  {
    id: 'crm',
    label: '[crm]',
    desc: 'Tailored ERP & internal operations tooling for teams',
    top: '46%',
    left: '6%',
    gridCellIndex: 0,
  },
  {
    id: 'mobile apps',
    label: '[mobile apps]',
    desc: 'Cross-platform iOS & Android mobile applications',
    top: '52%',
    left: '84%',
    gridCellIndex: 3,
  },
  {
    id: 'saas',
    label: '[saas]',
    desc: 'Scalable cloud architectures with multi-tenant databases',
    top: '72%',
    left: '16%',
    gridCellIndex: 1,
  },
  {
    id: 'ai',
    label: '[ai]',
    desc: 'Autonomous agentic pipelines & LLM integrations',
    top: '70%',
    left: '76%',
    gridCellIndex: 2,
  },
  {
    id: 'branding',
    label: '[branding]',
    desc: 'Visual identity systems, typography & digital design guides',
    top: '36%',
    left: '48%',
    gridCellIndex: 1,
  },
]

export const Hero: React.FC = () => {
  const [activeBadge, setActiveBadge] = useState<FloatingBadge | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const badgesRef = useRef<HTMLDivElement>(null)
  const pillsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance animations
      const tl = gsap.timeline({ delay: 0.2 })

      tl.from(wordmarkRef.current, {
        y: 80,
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        ease: 'power4.out',
      })
      .from(taglineRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.6')
      .from(badgesRef.current?.children || [], {
        scale: 0.8,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'back.out(1.7)',
      }, '-=0.5')
      .from(pillsRef.current?.children || [], {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out',
      }, '-=0.3')

      // Subtle mouse parallax on hero elements
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e
        const xOffset = (clientX / window.innerWidth - 0.5) * 30
        const yOffset = (clientY / window.innerHeight - 0.5) * 30

        gsap.to(badgesRef.current, {
          x: xOffset,
          y: yOffset,
          duration: 1,
          ease: 'power1.out',
        })
      }

      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 sm:pb-16 overflow-hidden bg-bg-primary"
    >
      {/* 1px Grid Layer */}
      <GridOverlay columns={4} showLabels={true} />

      {/* Grid Box Highlight Layer when badge hovered */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-4 pointer-events-none z-0">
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

      {/* 3D Glass Centerpiece Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        <div className="w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] md:w-[620px] md:h-[620px]">
          <HeroCanvas />
        </div>
      </div>

      {/* Floating Interactive [bracketed] Labels */}
      <div ref={badgesRef} className="absolute inset-0 z-20 pointer-events-none">
        {BADGES.map((badge) => {
          const isActive = activeBadge?.id === badge.id
          return (
            <div
              key={badge.id}
              style={{ top: badge.top, left: badge.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group hidden sm:block"
              onMouseEnter={() => {
                setActiveBadge(badge)
                setCursor('link')
              }}
              onMouseLeave={() => {
                setActiveBadge(null)
                setCursor('default')
              }}
            >
              {/* Bracketed Pill Label */}
              <div
                className={`px-3 py-1 rounded-full font-mono text-xs uppercase tracking-wider backdrop-blur-md transition-all duration-300 flex items-center gap-1.5 cursor-pointer select-none ${
                  isActive
                    ? 'bg-accent text-black font-semibold shadow-[0_0_20px_rgba(255,90,31,0.6)] scale-110 border-accent'
                    : 'glass-pill text-white/80 hover:text-white border-white/20'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>{badge.label}</span>
              </div>

              {/* Hover Tooltip Descriptor */}
              {isActive && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2.5 w-60 p-2.5 rounded-xl bg-black/90 border border-accent/40 backdrop-blur-xl shadow-2xl text-[11px] font-mono text-white/90 z-30 animate-in fade-in zoom-in-95 duration-200">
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
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-white/40 uppercase">
          <div className="flex items-center gap-2">
            <span className="text-accent font-bold">[</span>
            <span>DIGITAL AGENCY // NASHIK</span>
            <span className="text-accent font-bold">]</span>
          </div>
          <div className="hidden sm:block">
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>
      </div>

      {/* Center Hero Content (Wordmark + Tagline) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center my-auto py-8 sm:py-16">
        {/* Giant INDIGEN Wordmark */}
        <h1
          ref={wordmarkRef}
          className="font-display font-black text-[14vw] sm:text-[13vw] lg:text-[140px] leading-none tracking-[-0.04em] text-white uppercase select-none transition-all duration-300"
        >
          <span className="text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)]">INDIGEN</span>
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="mt-6 sm:mt-8 text-base sm:text-xl md:text-2xl font-light text-text-secondary max-w-2xl sm:max-w-3xl mx-auto leading-relaxed px-4"
        >
          We design and engineer <span className="text-white font-medium">websites</span>,{' '}
          <span className="text-white font-medium">apps</span>,{' '}
          <span className="text-accent font-medium">CRMs</span> and{' '}
          <span className="text-white font-medium">SaaS products</span> that grow your business.
        </p>

        {/* Mobile quick badges list */}
        <div className="sm:hidden flex flex-wrap justify-center gap-2 mt-6">
          {['shopify', 'websites', 'crm', 'mobile apps', 'saas', 'ai', 'branding'].map((b) => (
            <span key={b} className="text-[10px] font-mono glass-pill px-2.5 py-1 text-white/70">
              [{b}]
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Section Controls: 3 Pill Tags (Design / Development / Marketing) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/[0.08]">
          {/* Three Pill Tags */}
          <div ref={pillsRef} className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <PillTag>Design</PillTag>
            <PillTag>Development</PillTag>
            <PillTag>Marketing</PillTag>
          </div>

          {/* Micro status ticker */}
          <div className="flex items-center gap-3 text-xs font-mono text-white/50">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>ACCEPTING NEW PROJECTS FOR Q1-Q2</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-accent" />
          </div>
        </div>
      </div>
    </section>
  )
}
