import React from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'
import { setCursor } from '@/components/common/CustomCursor'
import { cn } from '@/lib/utils'

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  strength?: number
  href?: string
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'outline',
  size = 'md',
  strength = 0.35,
  className = '',
  onClick,
  ...props
}) => {
  const magneticRef = useMagnetic(strength)

  const sizeStyles = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-xs',
    lg: 'px-8 py-3.5 text-sm',
  }[size]

  const variantStyles = {
    primary: 'bg-accent text-black font-semibold hover:bg-white hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]',
    outline: 'glass-pill text-text-primary hover:text-accent hover:border-accent hover:shadow-[0_0_20px_rgba(255,90,31,0.25)]',
    ghost: 'text-text-secondary hover:text-white',
  }[variant]

  return (
    <div ref={magneticRef as any} className="inline-block">
      <button
        type="button"
        onMouseEnter={() => setCursor('link')}
        onMouseLeave={() => setCursor('default')}
        onClick={onClick}
        className={cn(
          'relative inline-flex items-center justify-center rounded-full uppercase tracking-widest font-mono transition-all duration-300 active:scale-95 group',
          sizeStyles,
          variantStyles,
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </button>
    </div>
  )
}
