import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SHAPES = [
  { pos: [-4, 1, -3], type: 'oct', color: '#8b5cf6', speed: 0.008 },
  { pos: [4, -1, -2], type: 'tet', color: '#4f46e5', speed: 0.011 },
  { pos: [-3, -2, -4], type: 'ico', color: '#3b82f6', speed: 0.007 },
  { pos: [3, 2, -5], type: 'oct', color: '#7c3aed', speed: 0.013 },
  { pos: [0, -3, -3], type: 'tet', color: '#2563eb', speed: 0.009 },
]

function FloatingShape({ pos, type, color, speed }) {
  const ref = useRef()
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += speed
      ref.current.rotation.y += speed * 1.3
    }
  })
  const geo = type === 'ico'
    ? <icosahedronGeometry args={[0.35, 0]} />
    : type === 'tet'
    ? <tetrahedronGeometry args={[0.35, 0]} />
    : <octahedronGeometry args={[0.35, 0]} />
  return (
    <mesh ref={ref} position={pos}>
      {geo}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
    </mesh>
  )
}

function HelixStrands() {
  const groupRef = useRef()
  const timeRef = useRef(0)
  const meshRefs1 = useRef([])
  const meshRefs2 = useRef([])

  const COUNT = 60
  const RADIUS = 0.6
  const HEIGHT = 8

  useFrame((_, delta) => {
    timeRef.current += delta * 0.5
    for (let i = 0; i < COUNT; i++) {
      const t = (i / COUNT) * Math.PI * 4
      const z = (i / COUNT) * HEIGHT - HEIGHT / 2 + (timeRef.current % (HEIGHT / COUNT)) * COUNT / COUNT
      if (meshRefs1.current[i]) {
        meshRefs1.current[i].position.x = Math.cos(t) * RADIUS
        meshRefs1.current[i].position.y = Math.sin(t) * RADIUS
        meshRefs1.current[i].position.z = z
      }
      if (meshRefs2.current[i]) {
        meshRefs2.current[i].position.x = Math.cos(t + Math.PI) * RADIUS
        meshRefs2.current[i].position.y = Math.sin(t + Math.PI) * RADIUS
        meshRefs2.current[i].position.z = z
      }
    }
  })

  return (
    <group ref={groupRef}>
      {Array.from({ length: COUNT }).map((_, i) => (
        <mesh key={`s1-${i}`} ref={el => { meshRefs1.current[i] = el }}>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>
      ))}
      {Array.from({ length: COUNT }).map((_, i) => (
        <mesh key={`s2-${i}`} ref={el => { meshRefs2.current[i] = el }}>
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshBasicMaterial color="#3b82f6" />
        </mesh>
      ))}
    </group>
  )
}

function ConnectionLines() {
  const positions = [
    [-4, 1, -3],
    [4, -1, -2],
    [-3, -2, -4],
    [3, 2, -5],
    [0, -3, -3],
  ]
  const lines = [
    [positions[0], positions[1]],
    [positions[1], positions[2]],
    [positions[2], positions[3]],
    [positions[3], positions[4]],
    [positions[4], positions[0]],
  ]
  return (
    <>
      {lines.map((line, i) => {
        const start = new THREE.Vector3(...line[0])
        const end = new THREE.Vector3(...line[1])
        const dir = end.clone().sub(start)
        const len = dir.length()
        const mid = start.clone().add(end).multiplyScalar(0.5)
        const quaternion = new THREE.Quaternion()
        const up = new THREE.Vector3(0, 1, 0)
        quaternion.setFromUnitVectors(up, dir.clone().normalize())
        return (
          <mesh key={i} position={mid.toArray()} quaternion={quaternion.toArray()}>
            <cylinderGeometry args={[0.005, 0.005, len, 4]} />
            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.15} />
          </mesh>
        )
      })}
    </>
  )
}

export default function ContactScene() {
  return (
    <Canvas
      camera={{position: [0, 0, 6], fov: 60}}
      gl={{alpha: true, antialias: true}}
      style={{position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',}}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 2, 0]} intensity={1.5} color="#8b5cf6" />
      <HelixStrands />
      {SHAPES.map((s, i) => (
        <FloatingShape key={i} {...s} />
      ))}
      <ConnectionLines />
    </Canvas>
  )
}
