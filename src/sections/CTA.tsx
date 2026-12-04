import React, { useState, useRef } from 'react'
import { MagneticButton } from '@/components/common/MagneticButton'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { ArrowUpRight, Send, CheckCircle2, MessageSquare, Mail, Phone, MapPin } from 'lucide-react'
import confetti from 'canvas-confetti'

export const CTA: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null)
  const formCardRef = useRef<HTMLDivElement>(null)
  const prefersReduced = usePrefersReducedMotion()

  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Websites & Web Apps',
    budget: 'INR 1.5L - 3L / $2k - $4k',
    message: '',
  })

  useGSAP(
    () => {
      if (prefersReduced || !formCardRef.current) return

      gsap.from(formCardRef.current, {
        scrollTrigger: {
          trigger: formCardRef.current,
          start: 'top 84%',
          once: true,
        },
        y: 36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
      })
    },
    { scope: containerRef, dependencies: [prefersReduced] }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)

    if (!prefersReduced) {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#FF5A1F', '#ffffff', '#FF7A3D'],
      })
    }

    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        service: 'Websites & Web Apps',
        budget: 'INR 1.5L - 3L / $2k - $4k',
        message: '',
      })
    }, 5000)
  }

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-bg-primary overflow-hidden border-t border-white/[0.08]"
    >
      {/* Orange Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] bg-accent/10 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Giant Headline */}
        <div className="text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[06 // INITIATE COLLABORATION]</span>
          </div>

          <SplitHeading
            as="h2"
            type="chars"
            stagger={0.03}
            className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-9xl text-white tracking-tight leading-none uppercase select-none"
          >
            LET'S <span className="text-gradient-accent">BUILD</span>.
          </SplitHeading>

          <p className="text-text-secondary text-sm sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed px-2">
            Have a project in mind? Share your goals, timeline, and product vision with our studio.
          </p>
        </div>

        {/* Contact Grid: Form (Left) & Direct Info (Right) */}
        <div ref={formCardRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl border border-white/[0.12] bg-[#0A0A0A]/90 backdrop-blur-2xl">
            {submitted ? (
              <div className="py-12 sm:py-16 text-center space-y-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/20 border border-accent flex items-center justify-center mx-auto text-accent">
                  <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  Inquiry Received
                </h3>
                <p className="text-text-secondary text-sm max-w-md mx-auto">
                  Thank you for reaching out to Indigen Services. Our studio team will review your brief and follow up by email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Aarav Deshmukh"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-service" className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Service
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    >
                      <option>Websites & Web Apps</option>
                      <option>Shopify & E-commerce</option>
                      <option>CRM & Internal Tools</option>
                      <option>Mobile Apps</option>
                      <option>SaaS & AI Products</option>
                      <option>UI/UX & Brand Design</option>
                      <option>Digital Marketing</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-budget" className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Estimated Scope
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    >
                      <option>Starter / Landing Page</option>
                      <option>INR 1.5L - 3L / $2k - $4k</option>
                      <option>INR 3L - 6L / $4k - $8k</option>
                      <option>Custom SaaS / Enterprise</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                    Project Goals & Scope
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about what you want to build, target timeline, or current challenges..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-accent font-sans text-sm transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-center">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto sm:min-w-[260px] gap-2 shadow-[0_0_25px_rgba(255,90,31,0.4)]"
                  >
                    <span>Send Project Brief</span>
                    <Send className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Contacts & WhatsApp Fast Lane */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl space-y-4 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center text-green-400 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white">
                    Direct WhatsApp Channel
                  </h3>
                  <p className="text-[11px] font-mono text-text-secondary">
                    [TODO: Link verified studio WhatsApp number]
                  </p>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                Message our studio directly on WhatsApp for quick scope discussions or discovery scheduling.
              </p>

              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noreferrer"
                className="block w-full"
              >
                <MagneticButton variant="primary" size="md" className="w-full gap-2">
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </a>
            </div>

            <div className="glass-panel p-6 sm:p-8 rounded-2xl sm:rounded-3xl space-y-5 sm:space-y-6 border border-white/[0.08]">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="font-mono text-xs text-text-secondary space-y-1">
                  <p className="text-white font-medium">Nashik Studio</p>
                  <p>20.0059° N, 73.7898° E</p>
                  <p>Nashik, Maharashtra, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="font-mono text-xs text-text-secondary space-y-1 min-w-0">
                  <p className="text-white font-medium">Direct Email</p>
                  <a
                    href="mailto:contact@indigenservices.com"
                    onMouseEnter={() => setCursor('link')}
                    onMouseLeave={() => setCursor('default')}
                    className="hover:text-accent transition-colors block break-all"
                  >
                    contact@indigenservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="font-mono text-xs text-text-secondary space-y-1">
                  <p className="text-white font-medium">Studio Hours</p>
                  <p>Mon – Sat // IST (UTC +5:30)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
