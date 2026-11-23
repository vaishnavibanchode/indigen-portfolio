import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { GlassShard } from './GlassShard'
import { CanvasFallback } from './CanvasFallback'
import { useIsMobile, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

export const HeroCanvas: React.FC = () => {
  const isMobile = useIsMobile()
  const prefersReduced = usePrefersReducedMotion()

  // On low power / mobile / reduced motion, use graceful CSS glass poster
  if (isMobile || prefersReduced) {
    return <CanvasFallback />
  }

  return (
    <div className="w-full h-full relative">
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          className="w-full h-full"
        >
          {/* Ambient Lighting */}
          <ambientLight intensity={0.6} />

          {/* Key Orange Rim Light */}
          <pointLight position={[3, 3, 2]} intensity={5} color="#FF5A1F" distance={8} />

          {/* Fill White Light */}
          <pointLight position={[-3, -2, -1]} intensity={2.5} color="#FFFFFF" distance={8} />

          {/* Backlight for edge refraction */}
          <directionalLight position={[0, -4, -3]} intensity={2} color="#FF7A3D" />

          {/* The Glass Shard */}
          <GlassShard />
        </Canvas>
      </Suspense>
    </div>
  )
}
