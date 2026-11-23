import React from 'react'

export const FilmGrain: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-50 select-none opacity-[0.035] mix-blend-screen overflow-hidden"
      aria-hidden="true"
    >
      <svg className="w-full h-full">
        <filter id="noiseFilter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.8" 
            numOctaves="3" 
            stitchTiles="stitch" 
          />
          <feColorMatrix 
            type="matrix" 
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" 
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  )
}
