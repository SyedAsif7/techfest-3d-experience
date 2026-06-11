import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { 
  ScrollControls, 
  Scroll, 
  Sparkles, 
  PerspectiveCamera, 
  Stars,
  Text,
  Center
} from '@react-three/drei'

import Navbar from './Navbar.jsx'
import Hero3D from './components/three/Hero3D.jsx'
import FloatingObject from './components/three/FloatingObject.jsx'
import TechGrid from './components/three/TechGrid.jsx'
import UIContent from './components/ui/UIContent.jsx'

function Scene() {
  return (
    <>
      <color attach="background" args={['#020617']} />
      <fog attach="fog" args={['#020617', 5, 25]} />
      <ambientLight intensity={0.2} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#38bdf8" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sparkles count={100} scale={[15, 15, 15]} size={2} speed={0.5} opacity={0.3} color="#38bdf8" />

      <ScrollControls pages={15} damping={0.1}>
        <Scroll>
          <Hero3D />
          <TechGrid />
          <FloatingObject position={[-4, -6, -2]} color="#60a5fa" speed={1} distort={0.5} />
          <FloatingObject position={[4, -7, -1]} color="#818cf8" speed={1.5} distort={0.3} />
          <FloatingObject position={[0, -8, -3]} color="#38bdf8" speed={0.8} distort={0.6} />

          <Suspense fallback={null}>
            <Center position={[0, -15, -5]}><Text fontSize={3} color="#1e293b">LEGACY</Text></Center>
            <Center position={[0, -35, -5]}><Text fontSize={3} color="#1e293b">ROBOWARS</Text></Center>
            <Center position={[0, -55, -5]}><Text fontSize={3} color="#1e293b">ARENA</Text></Center>
            <Center position={[0, -75, -5]}><Text fontSize={3} color="#1e293b">INNOVATION</Text></Center>
            <Center position={[0, -95, -5]}><Text fontSize={3} color="#1e293b">ENTERTAIN</Text></Center>
            <Center position={[0, -115, -5]}><Text fontSize={3} color="#1e293b">IMPACT</Text></Center>
            <Center position={[0, -135, -5]}><Text fontSize={3} color="#1e293b">SUMMIT</Text></Center>
            <Center position={[0, -155, -5]}><Text fontSize={3} color="#1e293b">PARTNERS</Text></Center>
          </Suspense>
        </Scroll>

        <Scroll html>
          <UIContent />
        </Scroll>
      </ScrollControls>
    </>
  )
}

export default function App() {
  return (
    <div className="h-screen w-full bg-[#020617]">
      <Navbar />
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
        <Scene />
      </Canvas>
    </div>
  )
}
