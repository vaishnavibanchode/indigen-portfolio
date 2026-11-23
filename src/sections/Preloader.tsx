import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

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

  useEffect(() => {
    // 0 to 100 counter simulation
    const counterObj = { value: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        // Exit curtain wipe
        const exitTl = gsap.timeline({
          onComplete: () => {
            onComplete()
          },
        })

        exitTl.to(contentRef.current, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          ease: 'power2.in',
        })
        .to(topCurtainRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut',
        }, 'curtain')
        .to(bottomCurtainRef.current, {
          yPercent: 100,
          duration: 0.8,
          ease: 'power4.inOut',
        }, 'curtain')
      },
    })

    // Animate letters reveal
    tl.fromTo(
      lettersRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
      }
    )

    // Count 0 -> 100
    tl.to(
      counterObj,
      {
        value: 100,
        duration: 1.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          setCount(Math.round(counterObj.value))
        },
      },
      '-=0.3'
    )

    return () => {
      tl.kill()
    }
  }, [onComplete])

  const letters = 'INDIGEN'.split('')

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] pointer-events-auto flex flex-col justify-between overflow-hidden"
    >
      {/* Top Half Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#050505] border-b border-white/[0.08] z-10"
      />

      {/* Bottom Half Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#050505] border-t border-white/[0.08] z-10"
      />

      {/* Center Content */}
      <div
        ref={contentRef}
        className="relative z-20 w-full h-full flex flex-col justify-between p-6 sm:p-12 select-none"
      >
        {/* Top Diagnostic Badges */}
        <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-text-secondary uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span>[SYS_INIT: ONLINE]</span>
          </div>
          <div>[LOC: 20.0059° N, 73.7898° E // NASHIK]</div>
        </div>

        {/* Center: Brand Letters + Progress Counter */}
        <div className="text-center space-y-6">
          <div className="overflow-hidden flex justify-center items-center gap-1 sm:gap-3">
            {letters.map((char, index) => (
              <span
                key={index}
                ref={(el) => {
                  if (el) lettersRef.current[index] = el
                }}
                className="font-display font-black text-4xl sm:text-7xl md:text-8xl tracking-tight text-white inline-block"
              >
                {char}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="text-accent font-mono text-xs">[</span>
            <span className="font-mono text-sm tracking-widest text-white/90">
              INITIALIZING CREATIVE ENGINE
            </span>
            <span className="text-accent font-mono text-xs">]</span>
          </div>
        </div>

        {/* Bottom Bar: Numerical Progress */}
        <div className="flex items-end justify-between border-t border-white/10 pt-4">
          <div className="font-mono text-xs text-text-secondary">
            <span>AWWWARDS-LEVEL PORTFOLIO // 2026</span>
          </div>

          <div className="flex items-baseline gap-1 font-mono">
            <span className="text-4xl sm:text-6xl font-bold font-display text-accent">
              {count < 10 ? `00${count}` : count < 100 ? `0${count}` : count}
            </span>
            <span className="text-xs text-accent/70">%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
