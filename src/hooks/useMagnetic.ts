import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLDivElement | HTMLButtonElement | HTMLAnchorElement | null>(null)
  const prefersReduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced) return

    const quickX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power2.out' })
    const quickY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power2.out' })

    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent
      const { left, top, width, height } = el.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2

      quickX((mouseEvent.clientX - centerX) * strength)
      quickY((mouseEvent.clientY - centerY) * strength)
    }

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'elastic.out(1, 0.35)',
      })
    }

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength, prefersReduced])

  return ref
}
