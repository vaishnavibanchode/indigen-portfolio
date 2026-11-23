import React, { useState, useRef } from 'react'
import { MagneticButton } from '@/components/common/MagneticButton'
import { setCursor } from '@/components/common/CustomCursor'
import { ArrowUpRight, Send, CheckCircle2, MessageSquare, Mail, Phone, MapPin } from 'lucide-react'
import confetti from 'canvas-confetti'

export const CTA: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Websites & Web Apps',
    budget: '$3k - $5k',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)

    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#FF5A1F', '#ffffff', '#FF7A3D'],
    })

    setTimeout(() => {
      // Reset form after delay
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        service: 'Websites & Web Apps',
        budget: '$3k - $5k',
        message: '',
      })
    }, 5000)
  }

  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 bg-bg-primary overflow-hidden border-t border-white/[0.08]"
    >
      {/* Orange Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Giant Headline */}
        <div className="text-center space-y-6 mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
            <span>[INITIATE COLLABORATION]</span>
          </div>

          <h2 className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none uppercase select-none">
            LET'S <span className="text-gradient-accent">BUILD</span>.
          </h2>

          <p className="text-text-secondary text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Have a project in mind? Let's discuss your timeline, architecture, and revenue objectives.
          </p>
        </div>

        {/* Contact Grid: Form (Left) & Direct Info (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-12 rounded-3xl border border-white/[0.12] bg-[#0A0A0A]/90 backdrop-blur-2xl">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent flex items-center justify-center mx-auto text-accent">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  Inquiry Received!
                </h3>
                <p className="text-text-secondary text-sm max-w-md mx-auto">
                  Thank you for reaching out to Indigen Services. Our lead engineer will review your requirements and respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service Needed */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Service
                    </label>
                    <select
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
                    </select>
                  </div>

                  {/* Budget */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                      Approximate Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/10 text-white focus:outline-none focus:border-accent font-sans text-sm transition-colors"
                    >
                      <option>$1.5k - $3k (INR 1.2L - 2.5L)</option>
                      <option>$3k - $5k (INR 2.5L - 4.5L)</option>
                      <option>$5k - $10k (INR 4.5L - 8.5L)</option>
                      <option>$10k+ (Enterprise)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-text-secondary uppercase tracking-wider">
                    Project Goals & Scope
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about what you want to engineer, target dates, or current pain points..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-accent font-sans text-sm transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={() => setCursor('link')}
                  onMouseLeave={() => setCursor('default')}
                  className="w-full py-4 rounded-full bg-accent text-black font-display font-bold uppercase tracking-wider hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(255,90,31,0.4)]"
                >
                  <span>Submit Project Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Contacts & WhatsApp Fast Lane */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp Fast Lane Card */}
            <div className="glass-card p-8 rounded-3xl space-y-4 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center text-green-400">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-white">
                    Need an immediate reply?
                  </h4>
                  <p className="text-xs font-mono text-text-secondary">
                    Average response: under 30 minutes
                  </p>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                Chat directly with our co-founders on WhatsApp Business for quick architectural questions or estimate validation.
              </p>

              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="inline-block w-full"
              >
                <MagneticButton variant="primary" size="md" className="w-full gap-2">
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </a>
            </div>

            {/* Studio Details */}
            <div className="glass-panel p-8 rounded-3xl space-y-6 border border-white/[0.08]">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="font-mono text-xs text-text-secondary space-y-1">
                  <p className="text-white font-medium">Nashik Studio</p>
                  <p>20.0059° N, 73.7898° E</p>
                  <p>Nashik, Maharashtra 422005, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="font-mono text-xs text-text-secondary space-y-1">
                  <p className="text-white font-medium">Direct Inquiries</p>
                  <a
                    href="mailto:contact@indigenservices.com"
                    className="hover:text-accent transition-colors block"
                  >
                    contact@indigenservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="font-mono text-xs text-text-secondary space-y-1">
                  <p className="text-white font-medium">Telephone</p>
                  <p>+91 (Business Hours IST)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
