import React, { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'

export type CursorVariant = 'default' | 'view' | 'link' | 'drag' | 'hidden'

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const [cursorText, setCursorText] = useState<string>('')
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default')
  const [isVisible, setIsVisible] = useState<boolean>(false)

  useEffect(() => {
    // Disable on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return
    }

    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const mouse = { x: pos.x, y: pos.y }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      if (!isVisible) setIsVisible(true)

      gsap.to(cursor, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.1,
        ease: 'power2.out',
      })
    }

    const onMouseDown = () => {
      gsap.to([cursor, follower], { scale: 0.85, duration: 0.2 })
    }

    const onMouseUp = () => {
      gsap.to([cursor, follower], { scale: 1, duration: 0.2 })
    }

    const ticker = gsap.ticker.add(() => {
      // Smooth lerp for outer follower ring
      pos.x += (mouse.x - pos.x) * 0.15
      pos.y += (mouse.y - pos.y) * 0.15

      gsap.set(follower, {
        x: pos.x,
        y: pos.y,
      })
    })

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    // Listen to custom cursor events anywhere in the app
    const handleCursorUpdate = (e: CustomEvent<{ variant: CursorVariant; text?: string }>) => {
      setCursorVariant(e.detail.variant)
      setCursorText(e.detail.text || '')
    }

    window.addEventListener('update-cursor' as any, handleCursorUpdate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('update-cursor' as any, handleCursorUpdate)
      gsap.ticker.remove(ticker)
    }
  }, [isVisible])

  if (!isVisible) return null

  const isView = cursorVariant === 'view'
  const isLink = cursorVariant === 'link'

  return (
    <>
      {/* Inner tiny dot */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 ${
          isView ? 'opacity-0' : 'opacity-100'
        } ${isLink ? 'w-2 h-2 bg-accent' : 'w-1.5 h-1.5 bg-white'}`}
      />

      {/* Outer follower circle / View bubble */}
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 pointer-events-none z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-300 ${
          isView
            ? 'w-20 h-20 bg-accent text-black font-display font-bold text-[10px] tracking-widest shadow-[0_0_30px_rgba(255,90,31,0.6)]'
            : isLink
            ? 'w-12 h-12 border border-accent/60 bg-accent/10 backdrop-blur-xs scale-110'
            : 'w-8 h-8 border border-white/20'
        }`}
      >
        {isView && <span>{cursorText || 'VIEW'}</span>}
      </div>
    </>
  )
}

// Utility function to dispatch cursor changes easily from any component
export function setCursor(variant: CursorVariant, text?: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('update-cursor', {
        detail: { variant, text },
      })
    )
  }
}
