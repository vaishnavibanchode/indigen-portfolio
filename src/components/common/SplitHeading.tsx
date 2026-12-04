import React, { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

interface SplitHeadingProps {
  children: React.ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  type?: 'chars' | 'words' | 'lines'
  triggerOnScroll?: boolean
  delay?: number
  stagger?: number
  className?: string
}

export const SplitHeading: React.FC<SplitHeadingProps> = ({
  children,
  as: Tag = 'h2',
  type = 'lines',
  triggerOnScroll = true,
  delay = 0,
  stagger = 0.04,
  className = '',
}) => {
  const containerRef = useRef<HTMLElement | null>(null)
  const prefersReduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      const el = containerRef.current
      if (!el || prefersReduced) return

      const split = SplitText.create(el, {
        type: type === 'chars' ? 'lines,chars' : type === 'words' ? 'lines,words' : 'lines',
        mask: 'lines',
      })

      const targets =
        type === 'chars' ? split.chars : type === 'words' ? split.words : split.lines

      if (!targets || targets.length === 0) return

      gsap.from(targets, {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger,
        delay,
        ease: 'power4.out',
        ...(triggerOnScroll
          ? {
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          : {}),
      })

      return () => {
        split.revert()
      }
    },
    { scope: containerRef, dependencies: [prefersReduced, type, triggerOnScroll, delay, stagger] }
  )

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={cn(className)}>
      {children}
    </Tag>
  )
}
