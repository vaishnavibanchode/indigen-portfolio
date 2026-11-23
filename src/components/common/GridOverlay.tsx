import React from 'react'
import { cn } from '@/lib/utils'

interface GridOverlayProps {
  className?: string
  showLabels?: boolean
  columns?: number
}

export const GridOverlay: React.FC<GridOverlayProps> = ({
  className = '',
  showLabels = true,
  columns = 4,
}) => {
  return (
    <div 
      className={cn(
        'absolute inset-0 pointer-events-none z-0 select-none overflow-hidden',
        className
      )}
      aria-hidden="true"
    >
      {/* Vertical 1px grid lines */}
      <div className="w-full h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-4 md:grid-cols-4 lg:grid-cols-4 h-full relative border-x border-white/[0.08]">
        {Array.from({ length: columns - 1 }).map((_, i) => (
          <div
            key={`col-${i}`}
            className="h-full border-r border-white/[0.08] relative"
          >
            {showLabels && (
              <>
                <span className="absolute top-8 -right-3 text-[9px] font-mono tracking-widest text-white/30 hidden sm:inline-block">
                  [0{i + 1}.00]
                </span>
                <span className="absolute bottom-8 -right-3 text-[9px] font-mono tracking-widest text-white/30 hidden sm:inline-block">
                  [0{i + 1}.99]
                </span>
              </>
            )}
          </div>
        ))}

        {/* Horizontal subtle accent line */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/[0.04]" />
        
        {/* Nashik HQ coordinate watermark in the grid */}
        {showLabels && (
          <div className="absolute bottom-4 left-6 text-[10px] font-mono tracking-widest text-white/20 uppercase hidden md:block">
            INDIGEN // 20.0059° N, 73.7898° E // NSK_IN
          </div>
        )}
      </div>
    </div>
  )
}
