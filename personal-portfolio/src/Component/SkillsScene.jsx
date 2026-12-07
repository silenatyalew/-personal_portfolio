import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const torusData = [
  { position: [-5, 2, -2], color: "#7c3aed", speed: 0.12 },
  { position: [-2, -2, -3], color: "#6366f1", speed: 0.09 },
  { position: [1, 3, -4], color: "#4f46e5", speed: 0.14 },
  { position: [4, 1, -2], color: "#818cf8", speed: 0.1 },
  { position: [-4, -3, -3], color: "#7c3aed", speed: 0.11 },
  { position: [3, -3, -4], color: "#6366f1", speed: 0.13 },
  { position: [0, 0, -5], color: "#4f46e5", speed: 0.08 },
  { position: [-1, 2.5, -2.5], color: "#a78bfa", speed: 0.15 },
];

function FloatingTorus({ position, color, speed }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * speed;
      ref.current.rotation.y += delta * speed * 1.3;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[0.5, 0.18, 8, 24]} />
      <meshBasicMaterial wireframe color={color} transparent opacity={0.15} />
    </mesh>
  );
}

export default function SkillsScene() {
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
      {torusData.map((t, i) => (
        <FloatingTorus key={i} {...t} />
      ))}
    </Canvas>
  );
}
