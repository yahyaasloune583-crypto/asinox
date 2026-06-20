'use client'

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ServiceIcon({ type, position }: { type: string; position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  const geometry = useMemo(() => {
    switch (type) {
      case 'beam':
        return <boxGeometry args={[0.6, 0.08, 0.15]} />
      case 'pipe':
        return <cylinderGeometry args={[0.08, 0.08, 0.5, 12]} />
      case 'gear':
        return <torusGeometry args={[0.12, 0.04, 8, 16]} />
      case 'weld':
        return <octahedronGeometry args={[0.12]} />
      default:
        return <boxGeometry args={[0.2, 0.2, 0.2]} />
    }
  }, [type])

  const color = hovered ? '#ff6b35' : '#c0c0c0'

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
      >
        {geometry}
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.15}
          emissive={hovered ? '#ff4500' : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>
    </Float>
  )
}

export default function ServicesScene() {
  return (
    <div className="absolute inset-0 z-0 opacity-30">
      <Canvas
        shadows
        camera={{ position: [3, 2, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <pointLight position={[-3, 2, -3]} intensity={0.5} color="#ff8c00" />
        <ServiceIcon type="beam" position={[-1.5, 0.5, 0]} />
        <ServiceIcon type="pipe" position={[-0.5, -0.5, 0.5]} />
        <ServiceIcon type="gear" position={[0.5, 0.3, -0.3]} />
        <ServiceIcon type="weld" position={[1.5, -0.3, 0.2]} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <MeshReflectorMaterial
            mirror={0.5}
            blur={[300, 100]}
            resolution={1024}
            mixBlur={1}
            mixStrength={40}
            roughness={1}
            color="#0a0a0a"
            metalness={0.8}
          />
        </mesh>
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
