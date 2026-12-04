import React, { useEffect, useState, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { CursorVariant } from '@/lib/cursor'

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const [cursorText, setCursorText] = useState<string>('')
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default')
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const prefersReduced = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReduced) return
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return
    }

    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const mouse = { x: pos.x, y: pos.y }

    const quickX = gsap.quickTo(cursor, 'x', { duration: 0.1, ease: 'power3.out' })
    const quickY = gsap.quickTo(cursor, 'y', { duration: 0.1, ease: 'power3.out' })
    const followerX = gsap.quickSetter(follower, 'x', 'px')
    const followerY = gsap.quickSetter(follower, 'y', 'px')

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      if (!isVisible) setIsVisible(true)
      quickX(mouse.x)
      quickY(mouse.y)
    }

    const onMouseDown = () => {
      gsap.to([cursor, follower], { scale: 0.85, duration: 0.2 })
    }

    const onMouseUp = () => {
      gsap.to([cursor, follower], { scale: 1, duration: 0.2 })
    }

    const ticker = () => {
      pos.x += (mouse.x - pos.x) * 0.16
      pos.y += (mouse.y - pos.y) * 0.16
      followerX(pos.x)
      followerY(pos.y)
    }
    gsap.ticker.add(ticker)

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    const handleCursorUpdate = (e: Event) => {
      const custom = e as CustomEvent<{ variant: CursorVariant; text?: string }>
      setCursorVariant(custom.detail.variant)
      setCursorText(custom.detail.text || '')
    }

    window.addEventListener('update-cursor', handleCursorUpdate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('update-cursor', handleCursorUpdate)
      gsap.ticker.remove(ticker)
    }
  }, [isVisible, prefersReduced])

  if (prefersReduced || !isVisible || cursorVariant === 'hidden') return null

  const isView = cursorVariant === 'view'
  const isLink = cursorVariant === 'link'
  const isDrag = cursorVariant === 'drag'

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200 mix-blend-difference ${
          isView || isDrag ? 'opacity-0' : 'opacity-100'
        } ${isLink ? 'w-2.5 h-2.5 bg-accent' : 'w-2 h-2 bg-white'}`}
      />

      <div
        ref={followerRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-300 ${
          isView
            ? 'w-20 h-20 bg-accent text-black font-display font-bold text-[10px] tracking-widest shadow-[0_0_30px_rgba(255,90,31,0.6)]'
            : isDrag
            ? 'w-20 h-20 bg-white text-black font-mono font-bold text-[10px] tracking-widest shadow-[0_0_25px_rgba(255,255,255,0.35)]'
            : isLink
            ? 'w-12 h-12 border border-accent/70 bg-accent/10 backdrop-blur-xs scale-110'
            : 'w-8 h-8 border border-white/25 mix-blend-difference'
        }`}
      >
        {isView && <span>{cursorText || 'VIEW'}</span>}
        {isDrag && <span>{cursorText || 'DRAG'}</span>}
      </div>
    </>
  )
}
