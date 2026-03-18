import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function HologramCard({ onClick, variant = "command" }) {
  const cardRef = useRef();
  const glowRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cardRef.current) {
      cardRef.current.rotation.y = Math.sin(t * 0.5) * 0.35;
      cardRef.current.position.y = 1.7 + Math.sin(t * 1.1) * 0.14;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.2 + Math.sin(t * 2.2) * 0.08;
    }
  });

  const baseColor = variant === "studio" ? "#00ff88" : "#00f5ff";

  return (
    <group onClick={onClick}>
      <mesh ref={glowRef} position={[0, 1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.4, 48]} />
        <meshBasicMaterial
          color={baseColor}
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={cardRef} position={[0, 1.7, 0.2]}>
        <boxGeometry args={[2.5, 1.4, 0.06]} />
        <meshStandardMaterial
          color="#050510"
          emissive={baseColor}
          emissiveIntensity={1.3}
          opacity={0.85}
          transparent
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 1.7, 0.24]}>
        <planeGeometry args={[2.3, 1.2]} />
        <meshBasicMaterial
          transparent
          opacity={0.92}
          side={THREE.DoubleSide}
        >
          <canvasTexture
            attach="map"
            args={[
              (() => {
                const canvas = document.createElement("canvas");
                canvas.width = 512;
                canvas.height = 256;
                const ctx = canvas.getContext("2d");
                if (!ctx) return canvas;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
                gradient.addColorStop(0, "rgba(0,245,255,0.85)");
                gradient.addColorStop(1, "rgba(123,47,255,0.85)");
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 3;
                ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

                ctx.font = "bold 34px Orbitron";
                ctx.fillStyle = "#e8eaf6";
                ctx.textAlign = "left";
                ctx.fillText("ROHIT SONI", 40, 90);

                ctx.font = "22px JetBrains Mono";
                ctx.fillStyle = "#9e9eb8";
                ctx.fillText("Senior Software Engineer", 40, 135);

                ctx.font = "16px Space Mono";
                ctx.fillStyle = "#00f5ff";
                ctx.fillText("Cloud · DevOps · Data Platforms", 40, 175);

                ctx.globalAlpha = 0.5;
                ctx.fillStyle = "rgba(0,245,255,0.15)";
                ctx.fillRect(40, 195, 260, 6);
                ctx.globalAlpha = 1;

                return canvas;
              })()
            ]}
          />
        </meshBasicMaterial>
      </mesh>
    </group>
  );
}

export default HologramCard;

