import React, { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { getLenis } from '@/lib/lenis'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface PreloaderProps {
  onComplete: () => void
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const topCurtainRef = useRef<HTMLDivElement>(null)
  const bottomCurtainRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const lettersRef = useRef<HTMLSpanElement[]>([])
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (prefersReduced) {
        onComplete()
        return
      }

      const lenis = getLenis()
      lenis?.stop()

      const counterObj = { value: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          const exitTl = gsap.timeline({
            onComplete: () => {
              lenis?.start()
              onComplete()
            },
          })

          exitTl
            .to(contentRef.current, {
              opacity: 0,
              y: -20,
              duration: 0.35,
              ease: 'power2.in',
            })
            .to(
              topCurtainRef.current,
              {
                yPercent: -100,
                duration: 0.75,
                ease: 'power4.inOut',
              },
              'curtain'
            )
            .to(
              bottomCurtainRef.current,
              {
                yPercent: 100,
                duration: 0.75,
                ease: 'power4.inOut',
              },
              'curtain'
            )
        },
      })

      tl.fromTo(
        lettersRef.current,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.055,
          ease: 'power3.out',
        }
      ).to(
        counterObj,
        {
          value: 100,
          duration: 1.25,
          ease: 'power2.inOut',
          onUpdate: () => {
            setCount(Math.round(counterObj.value))
          },
        },
        '-=0.25'
      )

      return () => {
        lenis?.start()
      }
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  if (prefersReduced) return null

  const letters = 'INDIGEN'.split('')

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Indigen Services portfolio"
      className="fixed inset-0 z-[9999] pointer-events-auto flex flex-col justify-between overflow-hidden"
    >
      {/* Top Half Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#050505] border-b border-white/[0.12] z-10 will-change-transform"
      />

      {/* Bottom Half Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#050505] border-t border-white/[0.12] z-10 will-change-transform"
      />

      {/* Center Content */}
      <div
        ref={contentRef}
        className="relative z-20 w-full h-full flex flex-col justify-between p-5 sm:p-10 md:p-12 select-none will-change-transform"
      >
        {/* Top Diagnostic Badges */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest text-text-secondary uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span>[SYS_INIT: ONLINE]</span>
          </div>
          <div className="text-white/50">[20.0059° N, 73.7898° E // NASHIK]</div>
        </div>

        {/* Center: Brand Letters + Progress Counter */}
        <div className="text-center space-y-4 sm:space-y-6 px-2">
          <div className="overflow-hidden flex justify-center items-center gap-1 sm:gap-3">
            {letters.map((char, index) => (
              <span
                key={index}
                ref={(el) => {
                  if (el) lettersRef.current[index] = el
                }}
                className="font-display font-black text-[11vw] sm:text-7xl md:text-8xl tracking-tight text-white inline-block"
              >
                {char}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span className="text-accent font-mono text-xs">[</span>
            <span className="font-mono text-[11px] sm:text-sm tracking-widest text-white/90">
              INITIALIZING STUDIO ENGINE
            </span>
            <span className="text-accent font-mono text-xs">]</span>
          </div>
        </div>

        {/* Bottom Bar: Numerical Progress */}
        <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
          <div className="font-mono text-[10px] sm:text-xs text-text-secondary">
            <span>INDIGEN SERVICES // NASHIK, INDIA</span>
          </div>

          <div className="flex items-baseline gap-1 font-mono shrink-0">
            <span className="text-3xl sm:text-5xl md:text-6xl font-bold font-display text-accent">
              {count < 10 ? `00${count}` : count < 100 ? `0${count}` : count}
            </span>
            <span className="text-xs text-accent/70">%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
