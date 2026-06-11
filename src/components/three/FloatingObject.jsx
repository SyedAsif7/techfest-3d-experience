import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshWobbleMaterial } from '@react-three/drei'

export default function FloatingObject({ position, color, speed, distort }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime() * speed
    ref.current.position.y = position[1] + Math.sin(t) * 0.5
    ref.current.rotation.x = t * 0.2
    ref.current.rotation.y = t * 0.3
  })

  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <MeshWobbleMaterial color={color} factor={distort} speed={speed} />
    </mesh>
  )
}
