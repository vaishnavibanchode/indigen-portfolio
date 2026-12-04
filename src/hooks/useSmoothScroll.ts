import { useEffect } from 'react'
import { initLenis, destroyLenis } from '@/lib/lenis'
import { ScrollTrigger } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

export function useSmoothScroll() {
  const prefersReduced = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReduced) {
      destroyLenis()
      return
    }

    initLenis()

    const refreshTriggers = () => {
      ScrollTrigger.refresh()
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(refreshTriggers)
    }
    window.addEventListener('load', refreshTriggers)

    return () => {
      window.removeEventListener('load', refreshTriggers)
      destroyLenis()
    }
  }, [prefersReduced])
}
