import React, { useState, useEffect } from 'react'
import { MagneticButton } from '@/components/common/MagneticButton'
import { IndigenLogo } from '@/components/common/IndigenLogo'
import { setCursor } from '@/lib/cursor'
import { getLenis } from '@/lib/lenis'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const mobileMenuOpen = openForPath === location.pathname

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileMenuOpen])

  const navItems = [
    { label: 'Work', href: '#work', bracket: '01' },
    { label: 'Services', href: '#services', bracket: '02' },
    { label: 'Process', href: '#process', bracket: '03' },
    { label: 'About', href: '#problem', bracket: '04' },
  ]

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpenForPath(null)

    if (location.pathname !== '/') {
      navigate(`/${href}`)
      return
    }

    const target = document.querySelector<HTMLElement>(href)
    if (target) {
      const lenis = getLenis()
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.1 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? 'py-3 bg-bg-primary/90 backdrop-blur-xl border-b border-white/[0.08]'
          : 'py-4 sm:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: [ Indigen ] Logo */}
        <Link
          to="/"
          aria-label="Indigen Services Home"
          onMouseEnter={() => setCursor('link')}
          onMouseLeave={() => setCursor('default')}
          className="group flex items-center gap-1.5 sm:gap-2 font-display text-sm sm:text-base font-bold text-white transition-opacity hover:opacity-90 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="text-accent font-mono">[</span>
          <IndigenLogo className="h-5 sm:h-6 w-auto text-white group-hover:text-accent transition-colors" />
          <span className="text-accent font-mono">]</span>
        </Link>

        {/* Center: Tablet & Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 lg:gap-1.5 p-1 lg:p-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-lg"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`/${item.href}`}
              onClick={(e) => scrollToSection(e, item.href)}
              onMouseEnter={() => setCursor('link')}
              onMouseLeave={() => setCursor('default')}
              className="px-3 lg:px-4 py-1.5 rounded-full text-xs font-mono tracking-wider text-text-secondary hover:text-white hover:bg-white/10 transition-all duration-200 flex items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="hidden lg:inline text-[10px] text-white/30 font-normal">
                [{item.bracket}]
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right: Pill Button "Let's talk" (tablet & desktop) + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="hidden sm:inline-flex"
          >
            <MagneticButton
              variant="primary"
              size="sm"
              className="gap-1.5 shadow-[0_0_20px_rgba(255,90,31,0.35)]"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </a>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileMenuOpen ? null : location.pathname)}
            className="md:hidden p-2.5 rounded-full border border-white/20 text-white hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-full bg-bg-primary/95 backdrop-blur-2xl border-b border-white/10 px-5 py-6 flex flex-col gap-3 max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-2xl">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`/${item.href}`}
              onClick={(e) => scrollToSection(e, item.href)}
              className="flex items-center justify-between py-3.5 border-b border-white/5 font-display text-base tracking-wider uppercase text-text-secondary hover:text-accent active:text-accent"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-white/40">[{item.bracket}]</span>
            </a>
          ))}
          <div className="pt-3">
            <a
              href="/#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="flex items-center justify-center gap-2 w-full text-center py-3.5 bg-accent text-black font-display text-xs font-bold uppercase tracking-widest rounded-full"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
