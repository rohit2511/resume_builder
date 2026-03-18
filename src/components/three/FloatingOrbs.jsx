import React, { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function FloatingOrbs({ count = 5, radius = 3.2, variant = "command" }) {
  const orbs = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i += 1) {
      temp.push({
        angle: (i / count) * Math.PI * 2,
        distance: radius + Math.random() * 0.8,
        speed: 0.2 + Math.random() * 0.25,
        yOffset: -0.4 + Math.random() * 1.2
      });
    }
    return temp;
  }, [count, radius]);

  const groupRef = React.useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, idx) => {
      const orb = orbs[idx];
      const angle = orb.angle + t * orb.speed;
      child.position.x = Math.cos(angle) * orb.distance;
      child.position.z = Math.sin(angle) * orb.distance;
      child.position.y = orb.yOffset + Math.sin(t * 1.2 + idx) * 0.25;
    });
  });

  const colors =
    variant === "studio"
      ? ["#00f5ff", "#7b2fff", "#00ff88"]
      : variant === "data"
      ? ["#00f5ff", "#7b2fff", "#00ff88", "#00a3ff"]
      : ["#00f5ff", "#7b2fff"];

  return (
    <group ref={groupRef}>
      {orbs.map((_, i) => (
        <mesh key={i}>
          <sphereGeometry args={[0.24 + (i % 3) * 0.06, 32, 32]} />
          <meshStandardMaterial
            color={colors[i % colors.length]}
            emissive={colors[i % colors.length]}
            emissiveIntensity={variant === "studio" ? 1.1 : 1.5}
            transparent
            opacity={0.95}
          />
        </mesh>
      ))}
    </group>
  );
}

export default FloatingOrbs;

