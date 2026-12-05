import React, { Component, Suspense, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { GlassShard } from './GlassShard'
import { CanvasFallback } from './CanvasFallback'
import { useIsMobile, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

export const HeroCanvas: React.FC = () => {
  const isMobile = useIsMobile()
  const prefersReduced = usePrefersReducedMotion()

  if (prefersReduced) {
    return <CanvasFallback />
  }

  return (
    <WebGLErrorBoundary fallback={<CanvasFallback />}>
      <div className="w-full h-full relative" aria-hidden="true">
        {/* Soft orange backlight behind the 3D object */}
        <div className="absolute inset-0 m-auto w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-accent/25 blur-[85px] sm:blur-[95px] pointer-events-none" />
        <Suspense fallback={<CanvasFallback />}>
          <Canvas
            camera={{ position: [0, 0, 4.5], fov: 45 }}
            dpr={isMobile ? [1, 1.5] : [1, 1.75]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            className="w-full h-full"
          >
            <ambientLight intensity={0.6} />
            <pointLight position={[3, 3, 2]} intensity={6} color="#FF5A1F" distance={9} />
            <pointLight position={[-3, -2, -1]} intensity={2.5} color="#FFFFFF" distance={8} />
            <directionalLight position={[0, -4, -3]} intensity={2.5} color="#FF7A3D" />
            <GlassShard isMobile={isMobile} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  )
}

export default HeroCanvas
