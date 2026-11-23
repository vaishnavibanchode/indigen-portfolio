import React, { useState } from 'react'
import { PROJECTS, type Project } from '@/data/projects'
import { ProjectPlaceholderImage } from '@/components/common/ProjectPlaceholderImage'
import { PillTag } from '@/components/common/PillTag'
import { setCursor } from '@/components/common/CustomCursor'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const CATEGORIES = ['All', 'Shopify', 'Web', 'SaaS', 'Healthcare']

export const SelectedWork: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)

  const filteredProjects = PROJECTS.filter((proj: Project) => {
    if (activeFilter === 'All') return true
    return proj.categories.includes(activeFilter) || proj.category === activeFilter
  })

  return (
    <section
      id="work"
      className="relative py-28 sm:py-36 bg-bg-primary border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-8 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-accent uppercase">
              <span>[05 // SELECTED WORK]</span>
              <span className="w-8 h-[1px] bg-accent/40" />
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
              Engineered for impact.
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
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

        {/* Projects Grid / Interactive List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project: Project, index: number) => {
            const isHovered = hoveredProject === project.slug
            return (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                onMouseEnter={() => {
                  setHoveredProject(project.slug)
                  setCursor('view', 'VIEW')
                }}
                onMouseLeave={() => {
                  setHoveredProject(null)
                  setCursor('default')
                }}
                className="group relative flex flex-col justify-between glass-card rounded-2xl overflow-hidden p-6 transition-all duration-500 hover:border-accent/60"
              >
                {/* Top Media Container with Clip-Path Reveal */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-black/60 border border-white/[0.08]">
                  {/* Visual Artwork Placeholder */}
                  <div
                    className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      clipPath: isHovered
                        ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                        : 'polygon(0% 2%, 100% 0%, 100% 98%, 0% 100%)',
                      transition: 'clip-path 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s ease',
                    }}
                  >
                    <ProjectPlaceholderImage
                      title={project.title}
                      category={project.category}
                      year={project.year}
                      slug={project.slug}
                    />
                  </div>

                  {/* Corner indicator */}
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

                    <h3 className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-text-secondary text-xs sm:text-sm line-clamp-2 mt-2 leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Stack Badges */}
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
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
