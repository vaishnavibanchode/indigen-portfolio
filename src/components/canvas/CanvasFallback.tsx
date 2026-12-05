import React from 'react'

export const CanvasFallback: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative pointer-events-none select-none">
      {/* Soft Orange Ambient Glow */}
      <div className="absolute w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-accent/20 blur-[85px] sm:blur-[105px] animate-pulse-slow" />

      {/* Mobile: Clean minimal translucent orb (no busy square borders behind text) */}
      <div className="sm:hidden relative w-44 h-44 rounded-full border border-white/[0.08] bg-gradient-to-b from-white/[0.05] via-white/[0.015] to-transparent backdrop-blur-md shadow-[0_0_50px_rgba(255,90,31,0.18)] flex items-center justify-center">
        <div className="w-24 h-24 rounded-full border border-accent/20 bg-accent/[0.06] blur-[1px]" />
      </div>

      {/* Tablet / Low-Power Desktop: Faceted Glass Silhouette */}
      <div className="hidden sm:flex relative w-64 h-64 md:w-72 md:h-72 rotate-45 rounded-3xl border border-white/[0.12] bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-2xl shadow-[0_0_60px_rgba(255,90,31,0.22)] items-center justify-center">
        <div className="w-40 h-40 md:w-48 md:h-48 border border-white/[0.15] rounded-2xl bg-white/[0.03] backdrop-blur-md flex items-center justify-center -rotate-12">
          <div className="w-16 h-16 rounded-full bg-accent/35 blur-md" />
        </div>
      </div>
    </div>
  )
}
