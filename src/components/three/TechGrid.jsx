import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'

export default function TechGrid() {
  const gridRef = useRef()
  const scroll = useScroll()

  useFrame(() => {
    if (!gridRef.current) return
    const offset = scroll.offset
    gridRef.current.position.z = -10 + offset * 20
    gridRef.current.opacity = 1 - offset
  })

  return (
    <gridHelper 
      ref={gridRef} 
      args={[100, 50, '#1e293b', '#0f172a']} 
      position={[0, -2, 0]} 
    />
  )
}
