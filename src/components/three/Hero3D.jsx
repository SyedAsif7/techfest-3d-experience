import React, { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, useScroll } from '@react-three/drei'
import * as THREE from 'three'
import CyberRing from './CyberRing'

function useMouseParallax(intensity = 1) {
  const { mouse } = useThree()
  const ref = useRef()
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, (mouse.x * Math.PI) / 10 * intensity, 0.1)
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, (mouse.y * Math.PI) / 10 * intensity, 0.1)
    }
  })
  return ref
}

export default function Hero3D() {
  const meshRef = useMouseParallax(0.5)
  const scroll = useScroll()
  
  // Memoize positions for performance
  const orbitals = useMemo(() => {
    return [0, 1, 2, 3, 4].map((i) => ({
      position: [
        Math.cos(i * (Math.PI * 2 / 5)) * 2.5,
        Math.sin(i * (Math.PI * 2 / 5)) * 2.5,
        0
      ],
      speed: 2 + Math.random() * 2
    }))
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.getElapsedTime()
    const offset = scroll.offset
    
    meshRef.current.position.y = Math.sin(time) * 0.1
    meshRef.current.scale.setScalar(1 + offset * 1.5)
    meshRef.current.rotation.z += 0.005
    
    // Smooth color lerp
    const r = THREE.MathUtils.lerp(0.22, 0.1, offset)
    const g = THREE.MathUtils.lerp(0.74, 0.2, offset)
    const b = THREE.MathUtils.lerp(0.97, 0.8, offset)
    if (meshRef.current.material) {
      meshRef.current.material.color.setRGB(r, g, b)
    }
  })

  return (
    <group position={[0, 0, 0]}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1, 15]} />
          <MeshDistortMaterial 
            color="#38bdf8" 
            speed={2} 
            distort={0.3} 
            radius={1} 
            wireframe
          />
        </mesh>
      </Float>
      
      <CyberRing radius={1.5} color="#38bdf8" speed={0.4} />
      <CyberRing radius={1.8} color="#818cf8" speed={-0.2} />
      <CyberRing radius={2.2} color="#60a5fa" speed={0.15} />
      
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={3} />
      </mesh>
      
      <group>
        {orbitals.map((orbital, i) => (
          <Float key={i} speed={orbital.speed} rotationIntensity={1} floatIntensity={0.5}>
            <mesh position={orbital.position}>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial color="#38bdf8" wireframe />
            </mesh>
          </Float>
        ))}
      </group>
      
      <pointLight intensity={3} color="#38bdf8" />
    </group>
  )
}
