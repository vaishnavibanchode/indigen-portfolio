import React, { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

interface GlassShardProps {
  isMobile?: boolean
}

export const GlassShard: React.FC<GlassShardProps> = ({ isMobile = false }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const scrollProgressRef = useRef(0)
  const { pointer } = useThree()

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight || 900
      scrollProgressRef.current = Math.min(window.scrollY / heroHeight, 1.5)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return

    const scrollVal = scrollProgressRef.current
    const pointerFactor = isMobile ? 0.15 : 1
    const targetX = pointer.y * 0.45 * pointerFactor + scrollVal * 1.4
    const targetY = pointer.x * 0.55 * pointerFactor + scrollVal * 2.1

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetX + state.clock.elapsedTime * 0.18,
      0.06
    )
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.24,
      0.06
    )

    const baseScale = isMobile ? 1.55 : 1.8
    const targetScale = baseScale - scrollVal * 0.3
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, Math.max(targetScale, 1.05), 0.08)
    )
    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.12 - scrollVal * 0.45
  })

  return (
    <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.7}>
      <mesh ref={meshRef} scale={isMobile ? 1.55 : 1.8}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside={true}
          samples={isMobile ? 4 : 6}
          resolution={isMobile ? 256 : 512}
          transmission={0.96}
          roughness={0.1}
          thickness={1.35}
          ior={1.48}
          chromaticAberration={0.09}
          distortion={0.25}
          distortionScale={0.3}
          temporalDistortion={0.1}
          color="#ffffff"
          attenuationDistance={0.55}
          attenuationColor="#FF5A1F"
        />
      </mesh>
    </Float>
  )
}
