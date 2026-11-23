import React from 'react'

export const CanvasFallback: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative pointer-events-none select-none">
      {/* Orange Glow Underlay */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-accent/25 blur-[100px] animate-pulse-slow" />
      
      {/* Glass Shard Facet Simulation */}
      <div className="relative w-48 h-48 sm:w-72 sm:h-72 rotate-45 rounded-3xl border border-white/20 bg-gradient-to-br from-white/10 via-white/[0.03] to-transparent backdrop-blur-2xl shadow-[0_0_60px_rgba(255,90,31,0.25)] flex items-center justify-center">
        {/* Inner Diamond */}
        <div className="w-32 h-32 sm:w-48 sm:h-48 border border-white/30 rounded-2xl bg-white/[0.04] backdrop-blur-md flex items-center justify-center -rotate-12">
          <div className="w-16 h-16 rounded-full bg-accent/40 blur-md" />
        </div>
      </div>
    </div>
  )
}
