import React, { useRef, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { TransitionContext, type SharedRect } from '@/hooks/useFlipTransition'

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sharedRectRef = useRef<SharedRect | null>(null)

  const captureCardRect = useCallback((el: HTMLElement | null, slug: string) => {
    if (!el) return
    const rect = el.getBoundingClientRect()
    sharedRectRef.current = {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      slug,
    }
  }, [])

  const consumeCardRect = useCallback((slug: string) => {
    if (sharedRectRef.current && sharedRectRef.current.slug === slug) {
      const rect = sharedRectRef.current
      sharedRectRef.current = null
      return rect
    }
    return null
  }, [])

  return (
    <TransitionContext.Provider value={{ captureCardRect, consumeCardRect }}>
      {children}
    </TransitionContext.Provider>
  )
}

export const RouteCurtain: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation()
  const prefersReduced = usePrefersReducedMotion()

  if (prefersReduced) {
    return <>{children}</>
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <motion.div
          className="fixed inset-0 z-[9000] pointer-events-none bg-[#050505] border-b border-accent/40"
          initial={{ scaleY: 1, transformOrigin: 'top' }}
          animate={{ scaleY: 0, transformOrigin: 'top' }}
          exit={{ scaleY: 1, transformOrigin: 'bottom' }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
