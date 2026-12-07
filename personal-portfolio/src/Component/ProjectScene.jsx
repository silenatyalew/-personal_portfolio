import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function NewsShape({ isHovered }) {
  const torusRef = useRef()
  const orbitRef = useRef()
  const angleRef = useRef(0)
  const emissiveRef = useRef(0.5)

  useFrame((_, delta) => {
    const speed = isHovered ? 2.5 : 1
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.008 * speed
      torusRef.current.rotation.y += 0.012 * speed
    }
    angleRef.current += 0.02 * speed
    if (orbitRef.current) {
      orbitRef.current.position.x = Math.cos(angleRef.current) * 1.1
      orbitRef.current.position.y = Math.sin(angleRef.current) * 1.1
    }
    const targetEmissive = isHovered ? 0.9 : 0.5
    emissiveRef.current = THREE.MathUtils.lerp(emissiveRef.current, targetEmissive, 0.05)
    if (torusRef.current) {
      torusRef.current.material.emissiveIntensity = emissiveRef.current
    }
  })

  return (
    <>
      <mesh ref={torusRef}>
        <torusKnotGeometry args={[0.7, 0.25, 128, 16]} />
        <meshStandardMaterial
          color="#8b5cf6"
          metalness={0.8}
          roughness={0.2}
          emissive="#4c1d95"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh ref={orbitRef}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#a78bfa" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
      <pointLight position={[2, 2, 2]} intensity={2} color="#8b5cf6" />
      <pointLight position={[-2, -1, 2]} intensity={1} color="#3b82f6" />
      <ambientLight intensity={0.3} />
    </>
  )
}

function MobileShape({ isHovered }) {
  const octaRef = useRef()
  const ringRef = useRef()
  const emissiveRef = useRef(0.4)

  useFrame((_, delta) => {
    const speed = isHovered ? 2.5 : 1
    if (octaRef.current) {
      octaRef.current.rotation.x += 0.008 * speed
      octaRef.current.rotation.y += 0.012 * speed
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.01 * speed
    }
    const targetEmissive = isHovered ? 0.9 : 0.4
    emissiveRef.current = THREE.MathUtils.lerp(emissiveRef.current, targetEmissive, 0.05)
    if (octaRef.current) {
      octaRef.current.material.emissiveIntensity = emissiveRef.current
    }
  })

  return (
    <>
      <mesh ref={octaRef}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          metalness={0.9}
          roughness={0.1}
          emissive="#1e3a8a"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.3, 0.03, 8, 64]} />
        <meshStandardMaterial color="#3b82f6" wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
      <pointLight position={[-2, 2, 2]} intensity={2} color="#3b82f6" />
      <pointLight position={[2, -1, 2]} intensity={1} color="#4f46e5" />
      <ambientLight intensity={0.3} />
    </>
  )
}

export default function ProjectScene({ style, isHovered }) {
  const Shape = style === 'mobile' ? MobileShape : NewsShape
  return (
    <Canvas
      camera={{position: [0, 0, 3.2], fov: 55}}
      gl={{alpha: true, antialias: true}}
      style={{width: '100%', height: '100%', pointerEvents: 'none'}}
    >
      <Shape isHovered={isHovered} />
    </Canvas>
  )
}
