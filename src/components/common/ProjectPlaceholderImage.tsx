import React from 'react'

interface ProjectPlaceholderImageProps {
  title: string
  category: string
  year: string
  slug: string
  className?: string
}

export const ProjectPlaceholderImage: React.FC<ProjectPlaceholderImageProps> = ({
  title,
  category,
  year,
  slug,
  className = '',
}) => {
  // Generate distinct technical visual motifs based on category
  const renderMotif = () => {
    switch (category) {
      case 'Healthcare':
        return (
          <g stroke="#FF5A1F" strokeWidth="1.5" fill="none" opacity="0.8">
            <path d="M 50 150 L 120 150 L 140 100 L 160 200 L 180 120 L 200 160 L 220 150 L 350 150" />
            <circle cx="200" cy="160" r="4" fill="#FF5A1F" />
            <circle cx="160" cy="200" r="3" fill="#ffffff" />
            <rect x="180" y="70" width="40" height="40" rx="4" stroke="rgba(255,255,255,0.2)" />
            <path d="M 200 75 L 200 105 M 185 90 L 215 90" stroke="rgba(255,90,31,0.6)" />
          </g>
        )
      case 'Shopify':
        return (
          <g stroke="#FF5A1F" strokeWidth="1.5" fill="none" opacity="0.8">
            <path d="M 120 120 L 280 120 L 260 220 L 140 220 Z" />
            <path d="M 170 120 C 170 80, 230 80, 230 120" />
            <circle cx="170" cy="240" r="10" stroke="#ffffff" />
            <circle cx="230" cy="240" r="10" stroke="#ffffff" />
            <path d="M 100 90 L 130 90" stroke="rgba(255,255,255,0.3)" />
          </g>
        )
      case 'SaaS':
        return (
          <g stroke="#FF5A1F" strokeWidth="1.5" fill="none" opacity="0.8">
            <rect x="80" y="80" width="100" height="70" rx="6" stroke="rgba(255,255,255,0.4)" />
            <rect x="220" y="80" width="100" height="70" rx="6" stroke="rgba(255,255,255,0.4)" />
            <rect x="150" y="180" width="100" height="70" rx="6" stroke="#FF5A1F" />
            <path d="M 130 150 L 130 170 L 170 170 L 170 180" stroke="rgba(255,90,31,0.7)" />
            <path d="M 270 150 L 270 170 L 230 170 L 230 180" stroke="rgba(255,90,31,0.7)" />
          </g>
        )
      default: // Web
        return (
          <g stroke="#FF5A1F" strokeWidth="1.5" fill="none" opacity="0.8">
            <circle cx="200" cy="150" r="60" stroke="#FF5A1F" />
            <circle cx="200" cy="150" r="90" stroke="rgba(255,255,255,0.2)" strokeDasharray="6 6" />
            <line x1="80" y1="150" x2="320" y2="150" stroke="rgba(255,255,255,0.2)" />
            <line x1="200" y1="50" x2="200" y2="250" stroke="rgba(255,255,255,0.2)" />
          </g>
        )
    }
  }

  return (
    <div className={`relative w-full h-full min-h-[260px] sm:min-h-[340px] bg-[#0A0A0A] overflow-hidden flex flex-col justify-between p-6 select-none border border-white/[0.08] ${className}`}>
      {/* Background radial gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

      {/* 1px Grid vector lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <defs>
          <pattern id={`grid-${slug}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${slug})`} />
      </svg>

      {/* Top Meta Bar */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono tracking-widest text-white/50 uppercase">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>[INDIGEN ARCHIVE // {year}]</span>
        </div>
        <span className="px-2 py-0.5 rounded border border-white/20 bg-white/[0.04] text-accent">
          {category}
        </span>
      </div>

      {/* Center Motif Artwork */}
      <div className="relative z-10 flex items-center justify-center my-auto">
        <svg viewBox="0 0 400 300" className="w-full max-w-[280px] h-auto drop-shadow-[0_0_15px_rgba(255,90,31,0.2)]">
          {renderMotif()}
        </svg>
      </div>

      {/* Bottom Technical Spec */}
      <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-end justify-between">
        <div>
          <div className="font-display font-bold text-lg text-white tracking-wide">
            {title}
          </div>
          <div className="font-mono text-[9px] text-white/40 tracking-widest uppercase mt-0.5">
            SPEC: PRODUCTION RELEASE // VERIFIED
          </div>
        </div>

        <div className="font-mono text-[10px] text-accent">
          [PREVIEW]
        </div>
      </div>
    </div>
  )
}
