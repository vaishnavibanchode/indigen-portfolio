import React from 'react'

export const CanvasFallback: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative pointer-events-none select-none">
      {/* Orange Rim Glow Underlay */}
      <div className="absolute w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-accent/25 blur-[95px] animate-pulse-slow" />

      {/* Faceted 3D Crystal Poster Fallback (used only for reduced-motion or WebGL unavailable) */}
      <svg
        viewBox="0 0 240 240"
        className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 drop-shadow-[0_0_40px_rgba(255,90,31,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="shardFaceA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="100%" stopColor="rgba(255,90,31,0.12)" />
          </linearGradient>
          <linearGradient id="shardFaceB" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,90,31,0.28)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
          </linearGradient>
        </defs>
        <polygon points="120,18 205,72 185,172 120,222 55,172 35,72" fill="url(#shardFaceA)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <polygon points="120,18 205,72 120,118" fill="url(#shardFaceB)" stroke="rgba(255,90,31,0.45)" strokeWidth="1" />
        <polygon points="120,18 35,72 120,118" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <polygon points="205,72 185,172 120,118" fill="rgba(255,90,31,0.12)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <polygon points="35,72 55,172 120,118" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <polygon points="120,118 185,172 120,222 55,172" fill="rgba(0,0,0,0.35)" stroke="rgba(255,90,31,0.35)" strokeWidth="1" />
      </svg>
    </div>
  )
}
