import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function CyberRing({ radius, color, speed }) {
  const ref = useRef()
  useFrame((state) => {
    ref.current.rotation.z = state.clock.getElapsedTime() * speed
    ref.current.rotation.x = state.clock.getElapsedTime() * (speed * 0.5)
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
    </mesh>
  )
}
