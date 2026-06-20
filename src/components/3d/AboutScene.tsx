'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'

function PipeStructure() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  const steelMat = useMemo(() => (
    new THREE.MeshStandardMaterial({
      color: '#c0c0c0',
      metalness: 0.95,
      roughness: 0.1,
    })
  ), [])

  return (
    <group ref={groupRef}>
      {/* Main pipes */}
      {[0, 1, 2].map((i) => (
        <group key={i}>
          <mesh position={[-1 + i, 0, 0]} material={steelMat} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 2, 12]} />
          </mesh>
          <mesh position={[-1 + i, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={steelMat} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 1.5, 12]} />
          </mesh>
        </group>
      ))}

      {/* Connectors */}
      {[-0.5, 0.5].map((z, i) => (
        <mesh key={`conn-${i}`} position={[0, 0, z]} rotation={[0, 0, Math.PI / 2]} material={steelMat} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 2.5, 8]} />
        </mesh>
      ))}

      {/* Valve wheels */}
      {[0, 1].map((i) => (
        <group key={`valve-${i}`} position={[-0.5 + i, 0.8, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.12, 0.015, 8, 16]} />
            <meshStandardMaterial color="#ff4500" metalness={0.8} roughness={0.2} />
          </mesh>
          {[0, 1, 2, 3].map((j) => (
            <mesh key={j} rotation={[Math.PI / 2, 0, (j * Math.PI) / 2]} castShadow>
              <cylinderGeometry args={[0.008, 0.008, 0.12, 4]} />
              <meshStandardMaterial color="#ff4500" metalness={0.8} roughness={0.2} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

export default function AboutScene() {
  return (
    <div className="absolute inset-0 z-0 opacity-40">
      <Canvas
        shadows
        camera={{ position: [3, 2, 4], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <pointLight position={[-2, 2, -2]} intensity={0.4} color="#ff8c00" />
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.3}>
          <PipeStructure />
        </Float>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <MeshReflectorMaterial
            mirror={0.5}
            blur={[300, 100]}
            resolution={1024}
            mixBlur={1}
            mixStrength={40}
            roughness={1}
            depthScale={1.2}
            color="#0a0a0a"
            metalness={0.8}
          />
        </mesh>
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
