import { useRef, useEffect } from 'react'
import gsap from 'gsap'

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLDivElement | HTMLButtonElement | HTMLAnchorElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = el.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2

      const distanceX = e.clientX - centerX
      const distanceY = e.clientY - centerY

      // Magnetic attraction
      gsap.to(el, {
        x: distanceX * strength,
        y: distanceY * strength,
        duration: 0.35,
        ease: 'power2.out',
      })
    }

    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.3)',
      })
    }

    const mouseMoveListener = (e: Event) => handleMouseMove(e as MouseEvent)

    el.addEventListener('mousemove', mouseMoveListener)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', mouseMoveListener)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength])

  return ref
}
