import { useEffect } from 'react'
import { initLenis, destroyLenis } from '@/lib/lenis'

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = initLenis()
    return () => {
      destroyLenis()
    }
  }, [])
}
