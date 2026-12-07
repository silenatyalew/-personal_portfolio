import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 8 * Math.cbrt(Math.random());
      arr[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      ref.current.rotation.x += delta * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#a78bfa" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

const floatingShapes = [
  { position: [-3, 1, -2], speed: 0.18, color: "#6366f1", opacity: 0.18 },
  { position: [3, -1, -3], speed: 0.12, color: "#7c3aed", opacity: 0.22 },
  { position: [0, 2, -4], speed: 0.15, color: "#4f46e5", opacity: 0.15 },
  { position: [-1.5, -2, -2.5], speed: 0.2, color: "#818cf8", opacity: 0.2 },
];

function FloatingIcosahedron({ position, speed, color, opacity }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * speed;
      ref.current.rotation.y += delta * speed * 0.7;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshBasicMaterial wireframe color={color} transparent opacity={opacity} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Particles />
      {floatingShapes.map((shape, i) => (
        <FloatingIcosahedron key={i} {...shape} />
      ))}
    </Canvas>
  );
}
