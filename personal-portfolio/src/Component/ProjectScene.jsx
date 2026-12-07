import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const styleConfig = {
  news: { geometry: "torusKnot", color: "#a78bfa", args: [0.5, 0.18, 100, 16] },
  mobile: { geometry: "octahedron", color: "#60a5fa", args: [0.75, 0] },
  portfolio: { geometry: "icosahedron", color: "#6366f1", args: [0.75, 1] },
  embedded: { geometry: "icosahedron", color: "#6366f1", args: [0.75, 1] },
};

function SceneObject({ projectStyle, isHovered }) {
  const ref = useRef();
  const cfg = styleConfig[projectStyle] || styleConfig.portfolio;
  const baseSpeed = 0.4;

  useFrame((_, delta) => {
    if (!ref.current) return;
    const speed = isHovered ? delta * baseSpeed * 3 : delta * baseSpeed;
    ref.current.rotation.x += speed * 0.7;
    ref.current.rotation.y += speed;
    ref.current.rotation.z += speed * 0.3;
  });

  return (
    <mesh ref={ref}>
      {cfg.geometry === "torusKnot" && <torusKnotGeometry args={cfg.args} />}
      {cfg.geometry === "octahedron" && <octahedronGeometry args={cfg.args} />}
      {cfg.geometry === "icosahedron" && <icosahedronGeometry args={cfg.args} />}
      <meshStandardMaterial
        color={cfg.color}
        emissive={cfg.color}
        emissiveIntensity={0.4}
        wireframe={false}
        roughness={0.3}
        metalness={0.7}
      />
    </mesh>
  );
}

export default function ProjectScene({ projectStyle = "portfolio", isHovered = false }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 50 }}
      gl={{ alpha: true }}
      style={{ width: "100%", height: "100%", display: "block", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 2]} intensity={1.5} color="#a78bfa" />
      <SceneObject projectStyle={projectStyle} isHovered={isHovered} />
    </Canvas>
  );
}
