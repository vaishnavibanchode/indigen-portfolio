import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { GlassShard } from './GlassShard'
import { CanvasFallback } from './CanvasFallback'
import { useIsLowPowerDevice } from '@/hooks/useMediaQuery'

export const HeroCanvas: React.FC = () => {
  const isLowPower = useIsLowPowerDevice()

  if (isLowPower) {
    return <CanvasFallback />
  }

  return (
    <div className="w-full h-full relative" aria-hidden="true">
      {/* Subtle orange backlight behind the 3D object */}
      <div className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-accent/25 blur-[95px] pointer-events-none" />
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          dpr={[1, 1.75]}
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
          <GlassShard />
        </Canvas>
      </Suspense>
    </div>
  )
}

export default HeroCanvas
