import React, { useRef, useEffect } from 'react'
import { TECH_STACK, type TechItem } from '@/data/techStack'
import { getLenis } from '@/lib/lenis'
import gsap from 'gsap'

export const TechMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    // Infinite GSAP marquee
    const tween = gsap.to(track, {
      xPercent: -50,
      ease: 'none',
      duration: 25,
      repeat: -1,
    })

    // Listen to Lenis scroll velocity to dynamically accelerate the marquee
    const lenis = getLenis()
    let velTimeout: ReturnType<typeof setTimeout>

    const onScroll = (e: any) => {
      const velocity = Math.abs(e.velocity || 0)
      const targetTimeScale = 1 + Math.min(velocity * 0.15, 4)

      gsap.to(tween, {
        timeScale: targetTimeScale,
        duration: 0.2,
      })

      clearTimeout(velTimeout)
      velTimeout = setTimeout(() => {
        gsap.to(tween, {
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
      tween.kill()
      if (lenis) {
        lenis.off('scroll', onScroll)
      }
    }
  }, [])

  // Duplicate array for seamless infinite marquee loop
  const items = [...TECH_STACK, ...TECH_STACK]

  return (
    <div
      ref={marqueeRef}
      className="relative py-12 sm:py-16 bg-[#040404] border-y border-white/[0.08] overflow-hidden select-none"
    >
      {/* Side gradient blur masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#040404] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#040404] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div
        ref={trackRef}
        className="flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform"
      >
        {items.map((tech: TechItem, index: number) => (
          <div
            key={`${tech.name}-${index}`}
            className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] hover:border-accent/50 hover:bg-white/[0.05] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="font-display font-bold text-sm sm:text-base text-white tracking-wider">
              {tech.name}
            </span>
            <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest pl-1">
              [{tech.category}]
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
