import React, { useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PROJECTS, type Project } from '@/data/projects'
import { ProjectPlaceholderImage } from '@/components/common/ProjectPlaceholderImage'
import { MagneticButton } from '@/components/common/MagneticButton'
import { PillTag } from '@/components/common/PillTag'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { useFlipTransition } from '@/hooks/useFlipTransition'
import { gsap, Flip, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { ArrowLeft, ArrowUpRight, CheckCircle, ShieldAlert, Quote } from 'lucide-react'

export const WorkDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const containerRef = useRef<HTMLElement>(null)
  const heroCoverRef = useRef<HTMLDivElement>(null)
  const { consumeCardRect } = useFlipTransition()
  const prefersReduced = usePrefersReducedMotion()

  const projectIndex = PROJECTS.findIndex((p: Project) => p.slug === slug)
  const project = PROJECTS[projectIndex]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useGSAP(
    () => {
      if (prefersReduced || !slug || !heroCoverRef.current) return

      const sourceRect = consumeCardRect(slug)
      const targetEl = heroCoverRef.current

      if (sourceRect) {
        const targetRect = targetEl.getBoundingClientRect()
        const scaleX = sourceRect.width / targetRect.width
        const scaleY = sourceRect.height / targetRect.height
        const dx = sourceRect.left - targetRect.left + (sourceRect.width - targetRect.width) / 2
        const dy = sourceRect.top - targetRect.top + (sourceRect.height - targetRect.height) / 2

        const state = Flip.getState(targetEl)
        gsap.set(targetEl, {
          x: dx,
          y: dy,
          scaleX,
          scaleY,
          transformOrigin: 'center center',
        })

        Flip.from(state, {
          duration: 0.85,
          ease: 'power4.inOut',
          clearProps: 'transform',
        })
      } else {
        gsap.from(targetEl, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        })
      }
    },
    { scope: containerRef, dependencies: [slug, prefersReduced] }
  )

  if (!project) {
    return (
      <main className="min-h-screen pt-36 sm:pt-40 pb-20 px-4 text-center">
        <h1 className="font-display text-3xl sm:text-4xl text-white mb-4">Case Study Not Found</h1>
        <p className="text-text-secondary mb-8 text-sm sm:text-base">
          The requested project could not be located in our archive.
        </p>
        <Link to="/">
          <MagneticButton variant="primary">Return Home</MagneticButton>
        </Link>
      </main>
    )
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

  const goToHomeHash = (hash: string) => {
    navigate(`/${hash}`)
  }

  return (
    <main
      ref={containerRef}
      className="min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 bg-bg-primary text-text-primary relative overflow-hidden"
    >
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[360px] h-[360px] sm:w-[700px] sm:h-[700px] bg-accent/5 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Navigation Bar */}
        <div className="mb-8 sm:mb-12">
          <button
            type="button"
            onClick={() => goToHomeHash('#work')}
            onMouseEnter={() => setCursor('link')}
            onMouseLeave={() => setCursor('default')}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-text-secondary hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>[BACK TO ALL PROJECTS]</span>
          </button>
        </div>

        {/* Project Header */}
        <div className="space-y-5 sm:space-y-6 pb-8 sm:pb-12 border-b border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <PillTag active={true}>{project.category}</PillTag>
            <span className="text-xs font-mono text-white/50">[{project.year}]</span>
            <span className="text-xs font-mono text-white/50">// {project.client}</span>
          </div>

          <SplitHeading
            as="h1"
            type="words"
            triggerOnScroll={false}
            className="font-display font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-tight"
          >
            {project.title}
          </SplitHeading>

          <p className="text-base sm:text-xl md:text-2xl text-text-secondary font-light max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/[0.06] text-xs font-mono">
            <div>
              <span className="text-white/40 block mb-1">[ROLE]</span>
              <span className="text-white font-medium">{project.role}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">[YEAR]</span>
              <span className="text-white font-medium">{project.year}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">[CATEGORY]</span>
              <span className="text-accent font-medium">{project.categories.join(' / ')}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">[LIVE URL]</span>
              <span className="text-text-secondary truncate block">{project.liveUrl}</span>
            </div>
          </div>
        </div>

        {/* Hero Artwork / Shared-Element Flip Target */}
        <div
          ref={heroCoverRef}
          data-flip-id={`project-cover-${project.slug}`}
          className="my-8 sm:my-12 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-2xl will-change-transform"
        >
          <ProjectPlaceholderImage
            title={project.title}
            category={project.category}
            year={project.year}
            slug={project.slug}
            alt={`${project.title} hero showcase placeholder`}
            className="min-h-[240px] sm:min-h-[380px] lg:min-h-[500px]"
          />
        </div>

        {/* Overview & Challenge / Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-8 sm:py-12 border-b border-white/[0.08]">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono tracking-widest text-accent uppercase">
              [THE ARCHITECTURE]
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Engineering the solution.
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6 sm:space-y-10">
            <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>The Problem & Bottleneck</span>
              </div>
              <p className="text-text-primary text-sm sm:text-base leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-3 border-accent/30">
              <div className="flex items-center gap-2 text-xs font-mono text-white/90 uppercase tracking-wider">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>Engineered Solution</span>
              </div>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                {project.solution}
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-white/40 uppercase">
                [TECHNOLOGY STACK USED]
              </span>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-2 rounded-xl text-xs font-mono bg-white/[0.04] border border-white/10 text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Project Gallery (Placeholder Frames) */}
        {project.gallery.length > 0 && (
          <div className="py-8 sm:py-12 border-b border-white/[0.08] space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest">
              <span>[INTERFACE GALLERY // PLACEHOLDER SCREENS]</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((galleryPath, gIdx) => (
                <div key={galleryPath} className="rounded-2xl overflow-hidden border border-white/10">
                  <ProjectPlaceholderImage
                    title={`${project.title} — Screen 0${gIdx + 1}`}
                    category={project.category}
                    year={project.year}
                    slug={`${project.slug}-screen-0${gIdx + 1}`}
                    alt={`${project.title} interface gallery screen ${gIdx + 1} placeholder`}
                    className="min-h-[220px] sm:min-h-[260px]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results & Verification Section */}
        <div className="py-8 sm:py-12 border-b border-white/[0.08] space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest">
            <span>[METRICS & VERIFICATION DATA]</span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
            Verified Outcomes & Benchmarks
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {project.results.map((res, rIdx) => (
              <div
                key={rIdx}
                className="p-5 sm:p-6 rounded-2xl border border-dashed border-white/20 bg-white/[0.015] space-y-2"
              >
                <div className="font-mono text-xs text-accent uppercase">
                  [BENCHMARK 0{rIdx + 1}]
                </div>
                <p className="text-sm font-mono text-text-secondary">{res}</p>
              </div>
            ))}
          </div>

          {project.testimonial && (
            <div className="mt-6 sm:mt-8 p-6 sm:p-8 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase">
                <Quote className="w-4 h-4" />
                <span>[CLIENT TESTIMONIAL PLACEHOLDER]</span>
              </div>
              <p className="text-sm sm:text-base font-mono text-text-secondary italic">
                "{project.testimonial.quote}"
              </p>
              <div className="text-xs font-mono text-white/50">
                — {project.testimonial.author}, {project.testimonial.role}
              </div>
            </div>
          )}
        </div>

        {/* Next Project Footer Bar */}
        <div className="pt-10 sm:pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            to={`/work/${nextProject.slug}`}
            onMouseEnter={() => setCursor('link')}
            onMouseLeave={() => setCursor('default')}
            className="group flex items-center gap-4 text-left"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-colors shrink-0">
              <ArrowUpRight className="w-5 h-5 text-white group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase block">
                NEXT PROJECT
              </span>
              <span className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-accent transition-colors">
                {nextProject.title}
              </span>
            </div>
          </Link>

          <MagneticButton
            variant="primary"
            className="w-full sm:w-auto"
            onClick={() => goToHomeHash('#contact')}
          >
            Start a Similar Project
          </MagneticButton>
        </div>
      </div>
    </main>
  )
}

export default WorkDetail
