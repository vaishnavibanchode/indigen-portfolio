import React, { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import { setCursor } from '@/lib/cursor'
import { getLenis } from '@/lib/lenis'

const CURRENT_YEAR = new Date().getFullYear()

const LinkedInIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.37 9.74v-8.37H5.08v8.37h2.75Z"/>
  </svg>
)

const TwitterIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const GithubIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
  </svg>
)

const InstagramIcon = () => (
  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

export const Footer: React.FC = () => {
  const [time, setTime] = useState<string>('')

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }
      setTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()))
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const scrollToTop = () => {
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const socials = [
    { label: 'LinkedIn', icon: LinkedInIcon, href: 'https://linkedin.com' },
    { label: 'Twitter', icon: TwitterIcon, href: 'https://twitter.com' },
    { label: 'GitHub', icon: GithubIcon, href: 'https://github.com' },
    { label: 'Instagram', icon: InstagramIcon, href: 'https://instagram.com' },
  ]

  return (
    <footer className="relative bg-[#030303] border-t border-white/[0.08] overflow-hidden pt-14 sm:pt-16 pb-10 sm:pb-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Info Grid: 1-col mobile, 2x2 tablet, 4-col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 sm:pb-16 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="text-[11px] font-mono tracking-widest text-accent uppercase">
              [01 // STUDIO]
            </div>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              Digital product & engineering studio based in Nashik, Maharashtra, India. We design and build websites, apps, CRMs, and SaaS products.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-mono tracking-widest text-accent uppercase">
              [02 // NASHIK_HQ]
            </div>
            <div className="space-y-1 font-mono text-xs text-text-secondary">
              <p>20.0059° N, 73.7898° E</p>
              <p className="text-white/90">Nashik, Maharashtra, India</p>
              <div className="pt-2 flex items-center gap-2 text-accent">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <span className="font-mono text-xs">{time ? `${time} IST` : 'LIVE'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-mono tracking-widest text-accent uppercase">
              [03 // INQUIRIES]
            </div>
            <div className="space-y-1.5 font-mono text-xs">
              <a
                href="mailto:contact@indigenservices.com"
                className="block text-text-secondary hover:text-accent transition-colors break-all"
              >
                contact@indigenservices.com
              </a>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noreferrer"
                className="block text-text-secondary hover:text-accent transition-colors"
              >
                WhatsApp Studio [TODO: Number]
              </a>
            </div>
          </div>

          <div className="flex sm:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              onMouseEnter={() => setCursor('link')}
              onMouseLeave={() => setCursor('default')}
              className="glass-pill px-4 py-2.5 rounded-full flex items-center gap-2 text-xs font-mono tracking-widest uppercase hover:border-accent group focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="py-8 sm:py-12 flex justify-center items-center overflow-hidden select-none">
          <span className="font-display font-black text-[14vw] sm:text-[13vw] leading-none tracking-tight text-white/[0.05] hover:text-white/[0.08] transition-colors whitespace-nowrap">
            INDIGEN
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.05] text-[11px] sm:text-xs font-mono text-white/40 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span>© {CURRENT_YEAR} INDIGEN SERVICES. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setCursor('link')}
                onMouseLeave={() => setCursor('default')}
                className="hover:text-accent transition-colors flex items-center gap-1.5"
              >
                <s.icon />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
