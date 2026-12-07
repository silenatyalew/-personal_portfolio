import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function SpinningTetra() {
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 1.2;
      ref.current.rotation.x += delta * 0.5;
    }
  });

  return (
    <mesh ref={ref}>
      <tetrahedronGeometry args={[0.7, 0]} />
      <meshStandardMaterial
        color="#a78bfa"
        emissive="#6366f1"
        emissiveIntensity={0.5}
        roughness={0.3}
        metalness={0.7}
      />
    </mesh>
  );
}

export default function LogoScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 2.2], fov: 45 }}
      style={{ width: 60, height: 40, display: "inline-block", verticalAlign: "middle" }}
      gl={{ alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 2, 2]} intensity={1.2} color="#a78bfa" />
      <SpinningTetra />
    </Canvas>
  );
}
