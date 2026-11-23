import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PROJECTS, type Project } from '@/data/projects'
import { ProjectPlaceholderImage } from '@/components/common/ProjectPlaceholderImage'
import { MagneticButton } from '@/components/common/MagneticButton'
import { PillTag } from '@/components/common/PillTag'
import { setCursor } from '@/components/common/CustomCursor'
import { ArrowLeft, ArrowUpRight, ExternalLink, CheckCircle, ShieldAlert } from 'lucide-react'

export const WorkDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const projectIndex = PROJECTS.findIndex((p: Project) => p.slug === slug)
  const project = PROJECTS[projectIndex]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <main className="min-h-screen pt-40 pb-20 px-4 text-center">
        <h1 className="font-display text-4xl text-white mb-4">Case Study Not Found</h1>
        <p className="text-text-secondary mb-8">The requested project could not be located in our archive.</p>
        <Link to="/">
          <MagneticButton variant="primary">Return Home</MagneticButton>
        </Link>
      </main>
    )
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

  return (
    <main className="min-h-screen pt-32 pb-24 bg-bg-primary text-text-primary relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Navigation Bar */}
        <div className="mb-12">
          <Link
            to="/#work"
            onMouseEnter={() => setCursor('link')}
            onMouseLeave={() => setCursor('default')}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>[BACK TO ALL PROJECTS]</span>
          </Link>
        </div>

        {/* Project Header */}
        <div className="space-y-6 pb-12 border-b border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-3">
            <PillTag active={true}>{project.category}</PillTag>
            <span className="text-xs font-mono text-white/50">[{project.year}]</span>
            <span className="text-xs font-mono text-white/50">// {project.client}</span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="text-xl sm:text-2xl text-text-secondary font-light max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>

          {/* Quick Meta Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/[0.06] text-xs font-mono">
            <div>
              <span className="text-white/40 block mb-1">[ROLE]</span>
              <span className="text-white font-medium">{project.role}</span>
            </div>
            <div>
              <span className="text-white/40 block mb-1">[TIMELINE]</span>
              <span className="text-white font-medium">Completed in {project.year}</span>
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

        {/* Hero Artwork / Showcase Card */}
        <div className="my-12 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <ProjectPlaceholderImage
            title={project.title}
            category={project.category}
            year={project.year}
            slug={project.slug}
            className="min-h-[380px] sm:min-h-[500px]"
          />
        </div>

        {/* Deep Dive Content: Challenge & Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-12 border-b border-white/[0.08]">
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono tracking-widest text-accent uppercase">
              [THE ARCHITECTURE]
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Engineering the solution.
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Every system we build starts with deep architectural modeling to eliminate bottlenecks before scaling.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-10">
            {/* The Challenge */}
            <div className="glass-card p-8 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>The Problem & Bottleneck</span>
              </div>
              <p className="text-text-primary text-base leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* The Solution */}
            <div className="glass-card p-8 rounded-2xl space-y-3 border-accent/30">
              <div className="flex items-center gap-2 text-xs font-mono text-white/90 uppercase tracking-wider">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>Engineered Solution</span>
              </div>
              <p className="text-text-secondary text-base leading-relaxed">
                {project.solution}
              </p>
            </div>

            {/* Tech Stack Matrix */}
            <div className="space-y-3">
              <span className="text-xs font-mono tracking-widest text-white/40 uppercase">
                [TECHNOLOGY STACK USED]
              </span>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-xl text-xs font-mono bg-white/[0.04] border border-white/10 text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results & Verification Section (With clearly marked TODO placeholders) */}
        <div className="py-12 border-b border-white/[0.08] space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase tracking-widest">
            <span>[METRICS & VERIFICATION DATA]</span>
          </div>

          <h3 className="font-display font-bold text-2xl text-white">
            Performance Benchmarks & Deliverables
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.results.map((res, rIdx) => (
              <div
                key={rIdx}
                className="p-6 rounded-2xl border border-dashed border-white/20 bg-white/[0.015] space-y-2"
              >
                <div className="font-mono text-xs text-accent uppercase">
                  [BENCHMARK 0{rIdx + 1}]
                </div>
                <p className="text-sm font-mono text-text-secondary">
                  {res}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Project Footer Bar */}
        <div className="pt-16 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            to={`/work/${nextProject.slug}`}
            onMouseEnter={() => setCursor('link')}
            onMouseLeave={() => setCursor('default')}
            className="group flex items-center gap-4 text-left"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-colors">
              <ArrowUpRight className="w-5 h-5 text-white group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase block">
                NEXT PROJECT
              </span>
              <span className="font-display font-bold text-xl text-white group-hover:text-accent transition-colors">
                {nextProject.title}
              </span>
            </div>
          </Link>

          <a href="/#contact">
            <MagneticButton variant="primary">
              Start a Similar Project
            </MagneticButton>
          </a>
        </div>
      </div>
    </main>
  )
}
