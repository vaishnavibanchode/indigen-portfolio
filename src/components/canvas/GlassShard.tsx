import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

export const GlassShard: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null)
  const { mouse } = useThree()

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // Smooth lerp rotation toward mouse pointer
    const targetX = mouse.y * 0.4
    const targetY = mouse.x * 0.5

    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX + state.clock.elapsedTime * 0.15, 0.05)
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY + state.clock.elapsedTime * 0.2, 0.05)
    
    // Gentle bobbing
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.8}>
        {/* Multi-faceted icosahedron geometry */}
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside={true}
          samples={8}
          resolution={512}
          transmission={0.96}
          roughness={0.12}
          thickness={1.3}
          ior={1.45}
          chromaticAberration={0.08}
          distortion={0.25}
          distortionScale={0.3}
          temporalDistortion={0.1}
          color="#ffffff"
          attenuationDistance={0.5}
          attenuationColor="#FF5A1F"
        />
      </mesh>
    </Float>
  )
}
