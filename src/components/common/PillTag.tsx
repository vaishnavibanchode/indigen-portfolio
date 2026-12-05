import React from 'react'
import { cn } from '@/lib/utils'

interface PillTagProps {
  children: React.ReactNode
  className?: string
  active?: boolean
  onClick?: () => void
}

export const PillTag: React.FC<PillTagProps> = ({
  children,
  className = '',
  active = false,
  onClick,
}) => {
  return (
    <span
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase transition-colors duration-300',
        active
          ? 'bg-accent text-black font-semibold shadow-[0_0_15px_rgba(255,90,31,0.4)] border border-accent'
          : 'glass-pill text-white/85 hover:text-white hover:border-white/40',
        onClick && 'cursor-pointer active:scale-95',
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-accent/80" />
      {children}
    </span>
  )
}
