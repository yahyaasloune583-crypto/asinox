'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'

function SteelStructure() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  const steelMaterial = useMemo(() => (
    new THREE.MeshStandardMaterial({
      color: '#b0b0b0',
      metalness: 0.95,
      roughness: 0.15,
      envMapIntensity: 1.5,
    })
  ), [])

  const darkSteelMaterial = useMemo(() => (
    new THREE.MeshStandardMaterial({
      color: '#404040',
      metalness: 0.9,
      roughness: 0.2,
      envMapIntensity: 1.2,
    })
  ), [])

  return (
    <group ref={groupRef}>
      {/* Main I-Beam */}
      <mesh position={[0, 0, 0]} material={steelMaterial} castShadow>
        <boxGeometry args={[4, 0.15, 0.3]} />
      </mesh>
      <mesh position={[0, 0.4, 0]} material={steelMaterial} castShadow>
        <boxGeometry args={[4, 0.1, 0.6]} />
      </mesh>
      <mesh position={[0, -0.4, 0]} material={steelMaterial} castShadow>
        <boxGeometry args={[4, 0.1, 0.6]} />
      </mesh>

      {/* Cross beams */}
      <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={darkSteelMaterial} castShadow>
        <boxGeometry args={[3, 0.12, 0.25]} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, Math.PI / 2]} material={darkSteelMaterial} castShadow>
        <boxGeometry args={[2.5, 0.12, 0.25]} />
      </mesh>

      {/* Pipes */}
      {[
        [-1.5, -0.8, 0.5],
        [1.5, -0.8, -0.5],
        [0, -0.8, 0.8],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} material={steelMaterial} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 1.5, 16]} />
        </mesh>
      ))}

      {/* Joint plates */}
      {[
        [-1.8, 0, 0],
        [1.8, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
      ].map((pos, i) => (
        <mesh key={`plate-${i}`} position={pos as [number, number, number]} material={darkSteelMaterial} castShadow>
          <boxGeometry args={[0.2, 0.5, 0.5]} />
        </mesh>
      ))}

      {/* Bolts */}
      {[
        [-1.8, 0.15, 0.15],
        [1.8, 0.15, 0.15],
        [-1.8, -0.15, 0.15],
        [1.8, -0.15, 0.15],
      ].map((pos, i) => (
        <mesh key={`bolt-${i}`} position={pos as [number, number, number]} castShadow>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#888" metalness={1} roughness={0.1} />
        </mesh>
      ))}
    </group>
  )
}

function Sparks() {
  const count = 30
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 6,
      ),
      speed: 0.5 + Math.random() * 1.5,
      offset: Math.random() * Math.PI * 2,
      scale: 0.02 + Math.random() * 0.03,
    }))
  }, [count])

  useFrame((state) => {
    if (!meshRef.current) return
    particles.forEach((particle, i) => {
      const t = state.clock.elapsedTime * particle.speed + particle.offset
      dummy.position.set(
        particle.position.x + Math.sin(t) * 0.3,
        particle.position.y + Math.sin(t * 2) * 0.2,
        particle.position.z + Math.cos(t) * 0.3,
      )
      const s = particle.scale * (0.5 + Math.sin(t * 3) * 0.5)
      dummy.scale.setScalar(s)
      dummy.updateMatrix()
      meshRef.current!.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color="#ff8c00" transparent opacity={0.8} />
    </instancedMesh>
  )
}

function SteelFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <MeshReflectorMaterial
        mirror={0.5}
        blur={[300, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={40}
        roughness={1}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#0a0a0a"
        metalness={0.8}
      />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        shadows
        camera={{ position: [4, 2, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={['#0a0a0a', 8, 25]} />
        <ambientLight intensity={0.2} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-3, 2, -3]} intensity={0.5} color="#ff8c00" />
        <spotLight
          position={[0, 5, 0]}
          angle={0.5}
          penumbra={1}
          intensity={1}
          castShadow
        />
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <SteelStructure />
        </Float>
        <Sparks />
        <SteelFloor />
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
