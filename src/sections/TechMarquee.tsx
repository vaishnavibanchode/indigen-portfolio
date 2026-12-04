import React, { useRef, useEffect } from 'react'
import { TECH_STACK, type TechItem } from '@/data/techStack'
import { setCursor } from '@/lib/cursor'
import { getLenis } from '@/lib/lenis'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

export const TechMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      const track = trackRef.current
      if (!track || prefersReduced) return

      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        ease: 'none',
        duration: 28,
        repeat: -1,
      })
    },
    { scope: marqueeRef, dependencies: [prefersReduced] }
  )

  useEffect(() => {
    if (prefersReduced) return
    const lenis = getLenis()
    let velTimeout: ReturnType<typeof setTimeout>

    const onScroll = (e: { velocity?: number }) => {
      if (!tweenRef.current) return
      const velocity = Math.abs(e.velocity || 0)
      const targetTimeScale = 1 + Math.min(velocity * 0.16, 4)

      gsap.to(tweenRef.current, {
        timeScale: targetTimeScale,
        duration: 0.2,
      })

      clearTimeout(velTimeout)
      velTimeout = setTimeout(() => {
        if (!tweenRef.current) return
        gsap.to(tweenRef.current, {
          timeScale: 1,
          duration: 0.8,
          ease: 'power2.out',
        })
      }, 150)
    }

    if (lenis) {
      lenis.on('scroll', onScroll)
    }

    return () => {
      clearTimeout(velTimeout)
      if (lenis) {
        lenis.off('scroll', onScroll)
      }
    }
  }, [prefersReduced])

  const items = prefersReduced ? TECH_STACK : [...TECH_STACK, ...TECH_STACK]

  return (
    <section
      aria-label="Technology stack marquee"
      ref={marqueeRef}
      onMouseEnter={() => {
        setCursor('drag', 'STACK')
        if (tweenRef.current) {
          gsap.to(tweenRef.current, { timeScale: 0.35, duration: 0.4 })
        }
      }}
      onMouseLeave={() => {
        setCursor('default')
        if (tweenRef.current) {
          gsap.to(tweenRef.current, { timeScale: 1, duration: 0.4 })
        }
      }}
      className="relative py-10 sm:py-14 lg:py-16 bg-[#040404] border-y border-white/[0.08] overflow-hidden select-none"
    >
      {/* Side gradient blur masks */}
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-28 lg:w-48 bg-gradient-to-r from-[#040404] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-28 lg:w-48 bg-gradient-to-l from-[#040404] to-transparent z-10 pointer-events-none" />

      <div
        ref={trackRef}
        className={`flex items-center gap-4 sm:gap-6 lg:gap-10 whitespace-nowrap will-change-transform ${
          prefersReduced ? 'flex-wrap justify-center px-4 sm:px-6' : ''
        }`}
      >
        {items.map((tech: TechItem, index: number) => (
          <div
            key={`${tech.name}-${index}`}
            className="flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] hover:border-accent/50 hover:bg-white/[0.05] transition-colors shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-display font-bold text-xs sm:text-sm lg:text-base text-white tracking-wider">
              {tech.name}
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] text-white/30 uppercase tracking-widest pl-1">
              [{tech.category}]
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
