import React, { useRef } from 'react'
import { cn } from '@/lib/utils'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface GridOverlayProps {
  className?: string
  showLabels?: boolean
  columns?: number
  parallax?: boolean
}

export const GridOverlay: React.FC<GridOverlayProps> = ({
  className = '',
  showLabels = true,
  columns = 4,
  parallax = true,
}) => {
  const gridRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (prefersReduced || !parallax || !gridRef.current) return

      gsap.to(labelsRef.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: gridRef, dependencies: [prefersReduced, parallax] }
  )

  return (
    <div
      ref={gridRef}
      className={cn(
        'absolute inset-0 pointer-events-none z-0 select-none overflow-hidden',
        className
      )}
      aria-hidden="true"
    >
      {/* 2 columns on mobile, 4 columns on tablet & desktop */}
      <div
        ref={labelsRef}
        className="w-full h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 relative border-x border-white/[0.12]"
      >
        {Array.from({ length: columns - 1 }).map((_, i) => (
          <div
            key={`col-${i}`}
            className={`h-full border-r border-white/[0.12] relative ${
              i === 1 ? '' : 'hidden md:block'
            }`}
          >
            {showLabels && (
              <>
                <span className="absolute top-8 -right-3 text-[9px] font-mono tracking-widest text-white/30 hidden sm:inline-block">
                  [0{i + 1}.00]
                </span>
                <span className="absolute bottom-8 -right-3 text-[9px] font-mono tracking-widest text-white/30 hidden sm:inline-block">
                  [0{i + 1}.99]
                </span>
              </>
            )}
          </div>
        ))}

        {/* Horizontal subtle 1px accent line */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/[0.08]" />

        {/* Nashik HQ coordinate watermark in the grid */}
        {showLabels && (
          <div className="absolute bottom-4 left-6 text-[10px] font-mono tracking-widest text-white/25 uppercase hidden md:block">
            INDIGEN // 20.0059° N, 73.7898° E // NSK_IN
          </div>
        )}
      </div>
    </div>
  )
}
