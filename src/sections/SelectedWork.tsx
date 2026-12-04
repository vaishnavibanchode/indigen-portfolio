import React, { useState, useRef } from 'react'
import { PROJECTS, type Project } from '@/data/projects'
import { ProjectPlaceholderImage } from '@/components/common/ProjectPlaceholderImage'
import { PillTag } from '@/components/common/PillTag'
import { SplitHeading } from '@/components/common/SplitHeading'
import { setCursor } from '@/lib/cursor'
import { useFlipTransition } from '@/hooks/useFlipTransition'
import { gsap, useGSAP } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { ArrowUpRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CATEGORIES = ['All', 'Shopify', 'Web', 'SaaS', 'Healthcare']

export const SelectedWork: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const containerRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const coverRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const navigate = useNavigate()
  const { captureCardRect } = useFlipTransition()
  const prefersReduced = usePrefersReducedMotion()

  const filteredProjects = PROJECTS.filter((proj: Project) => {
    if (activeFilter === 'All') return true
    return proj.categories.includes(activeFilter) || proj.category === activeFilter
  })

  useGSAP(
    () => {
      if (prefersReduced || !gridRef.current?.children) return

      gsap.fromTo(
        gridRef.current.children,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      )
    },
    { scope: containerRef, dependencies: [activeFilter, prefersReduced] }
  )

  const handleProjectClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault()
    setCursor('default')
    captureCardRect(coverRefs.current[slug] || null, slug)
    navigate(`/work/${slug}`)
  }

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-bg-primary border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16 pb-6 sm:pb-8 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
              <span>[04 // SELECTED WORK]</span>
              <span className="w-8 h-[1px] bg-accent/40" />
            </div>
            <SplitHeading
              as="h2"
              type="words"
              className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight"
            >
              Engineered for impact.
            </SplitHeading>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => (
              <PillTag
                key={cat}
                active={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </PillTag>
            ))}
          </div>
        </div>

        {/* Projects Grid: 1-col mobile, 2-col tablet, 3-col desktop */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project: Project) => {
            const isHovered = hoveredProject === project.slug
            return (
              <a
                key={project.slug}
                href={`/work/${project.slug}`}
                onClick={(e) => handleProjectClick(e, project.slug)}
                onMouseEnter={() => {
                  setHoveredProject(project.slug)
                  setCursor('view', 'VIEW')
                }}
                onMouseLeave={() => {
                  setHoveredProject(null)
                  setCursor('default')
                }}
                className="group relative flex flex-col justify-between glass-card rounded-2xl overflow-hidden p-5 sm:p-6 transition-all duration-500 hover:border-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                {/* Top Media Container */}
                <div
                  ref={(el) => {
                    coverRefs.current[project.slug] = el
                  }}
                  data-flip-id={`project-cover-${project.slug}`}
                  className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 sm:mb-6 bg-black/60 border border-white/[0.08]"
                >
                  <div
                    className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      clipPath: isHovered
                        ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                        : 'polygon(0% 3%, 100% 0%, 100% 97%, 0% 100%)',
                      transition: 'clip-path 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s ease',
                    }}
                  >
                    <ProjectPlaceholderImage
                      title={project.title}
                      category={project.category}
                      year={project.year}
                      slug={project.slug}
                      alt={`${project.title} — ${project.subtitle}`}
                    />
                  </div>

                  <div className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* Project Meta Details */}
                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary uppercase tracking-wider mb-2">
                      <span className="text-accent font-semibold">[{project.category}]</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-text-secondary text-xs sm:text-sm line-clamp-2 mt-2 leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((stk, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-white/60 border border-white/[0.05]"
                      >
                        {stk}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 text-accent/80">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
