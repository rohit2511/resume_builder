import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import FloatingOrbs from "./FloatingOrbs.jsx";
import HologramCard from "./HologramCard.jsx";

function Starfield() {
  const ref = useRef();
  const positions = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 550; i += 1) {
      const r = 12 + Math.random() * 18;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      pts.push(
        Math.sin(phi) * Math.cos(theta) * r,
        (Math.random() - 0.5) * 10,
        Math.sin(phi) * Math.sin(theta) * r
      );
    }
    return new Float32Array(pts);
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#9e9eb8"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

function DeskObjects({ onProfileClick, hovered, setHovered, variant }) {
  const monitorRef = useRef();
  const keyboardRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (monitorRef.current) {
      monitorRef.current.position.y = 1.1 + Math.sin(t * 1.6) * 0.06;
    }
    if (keyboardRef.current) {
      keyboardRef.current.position.y = 0.62 + Math.sin(t * 2.4) * 0.03;
    }
  });

  const neonColor =
    variant === "studio" ? "#b15dff" : variant === "data" ? "#00ffc8" : "#00f5ff";
  const orbCount = variant === "studio" ? 3 : variant === "data" ? 6 : 5;

  return (
    <group>
      {/* Desk top */}
      <mesh
        position={[0, 0.5, 0]}
        onPointerOver={() => setHovered("desk")}
        onPointerOut={() => setHovered(null)}
      >
        <boxGeometry args={[8, 0.3, 4]} />
        <meshStandardMaterial
          color="#050510"
          metalness={0.6}
          roughness={0.35}
          emissive={hovered === "desk" ? neonColor : "#111122"}
          emissiveIntensity={hovered === "desk" ? 0.6 : 0.25}
        />
      </mesh>

      {/* Desk edge glow */}
      <mesh position={[0, 0.66, 2.05]}>
        <boxGeometry args={[8.1, 0.05, 0.02]} />
        <meshBasicMaterial
          color={neonColor}
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Monitor */}
      <group ref={monitorRef} position={[0, 1.35, -0.7]}>
        <mesh
          onPointerOver={() => setHovered("monitor")}
          onPointerOut={() => setHovered(null)}
        >
          <boxGeometry args={[2.6, 1.6, 0.12]} />
          <meshStandardMaterial
            color="#050510"
            metalness={0.6}
            roughness={0.3}
            emissive={hovered === "monitor" ? neonColor : "#1a1a33"}
            emissiveIntensity={hovered === "monitor" ? 0.9 : 0.5}
          />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[2.3, 1.3]} />
          <meshBasicMaterial color="#050510" />
        </mesh>

        {/* Code lines */}
        <Html
          position={[0, 0, 0.071]}
          transform
          occlude
          style={{
            width: "270px",
            height: "155px",
            overflow: "hidden",
            borderRadius: "10px",
            background:
              "radial-gradient(circle at 0 0, rgba(0,245,255,0.2), transparent 55%), #050510",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "10px",
            color: "#e8eaf6",
            padding: "10px 12px",
            border: "1px solid rgba(0,245,255,0.35)",
            boxShadow: "0 0 18px rgba(0,245,255,0.7)"
          }}
          distanceFactor={4}
        >
          <div className="w-full h-full">
            <div className="flex items-center gap-1 text-[8px] text-[#9e9eb8]">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-accent uppercase tracking-[0.22em] text-[var(--neon-cyan)]">
                airflow · elasticsearch · kubernetes
              </span>
            </div>
            <pre className="mt-2 animate-pulse text-[9px] leading-[1.25] text-left text-[#9e9eb8]">
              <code>
                {`from airflow import DAG
from elasticsearch import Elasticsearch

dag = DAG("data_platform_orchestration")

es = Elasticsearch("https://search.internal")

def sync_metadata():
    """
    PB-scale lineage + ML-powered classification
    12+ years of production experience
    """
    ...`}
              </code>
            </pre>
          </div>
        </Html>
      </group>

      {/* Keyboard */}
      <mesh
        ref={keyboardRef}
        position={[0, 0.62, 0.8]}
        onPointerOver={() => setHovered("keyboard")}
        onPointerOut={() => setHovered(null)}
      >
        <boxGeometry args={[3, 0.14, 1]} />
        <meshStandardMaterial
          color="#080814"
          metalness={0.5}
          roughness={0.4}
          emissive={hovered === "keyboard" ? neonColor : "#111122"}
          emissiveIntensity={hovered === "keyboard" ? 0.9 : 0.5}
        />
      </mesh>

      {/* Keyboard keys glow */}
      <mesh position={[0, 0.69, 0.8]}>
        <boxGeometry args={[2.9, 0.02, 0.9]} />
        <meshBasicMaterial
          color={variant === "data" ? "#00a3ff" : "#7b2fff"}
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Profile hologram card */}
      <group
        position={[-2.5, 0.6, 0.4]}
        onPointerOver={() => setHovered("profile")}
        onPointerOut={() => setHovered(null)}
      >
        <HologramCard onClick={onProfileClick} variant={variant} />
      </group>

      {/* Floating orbs */}
      <FloatingOrbs variant={variant} count={orbCount} radius={variant === "studio" ? 2.8 : 3.4} />
    </group>
  );
}

function SceneWrapper({ onProfileClick, variant = "command" }) {
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = React.useState(null);
  const { gl } = useThree();

  React.useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.current = { x, y };
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    const targetRotX = mouse.current.y * 0.25;
    const targetRotY = mouse.current.x * 0.25;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.04
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.04
    );
  });

  gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  return (
    <group ref={groupRef}>
      <Starfield />

      <ambientLight intensity={0.45} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={variant === "studio" ? 0.8 : variant === "data" ? 1.3 : 1.2}
        color={variant === "studio" ? "#ffd8ff" : variant === "data" ? "#d1fff4" : "#ffffff"}
      />

      <pointLight
        position={[0, 3, 4]}
        intensity={variant === "studio" ? 1.1 : 1.4}
        color={variant === "studio" ? "#b15dff" : variant === "data" ? "#00ffc8" : "#00f5ff"}
      />
      <pointLight
        position={[-3, 3, -2]}
        intensity={variant === "studio" ? 1.4 : 1.1}
        color={variant === "studio" ? "#74e6ff" : variant === "data" ? "#2ea8ff" : "#7b2fff"}
      />
      <pointLight
        position={[3, 2, -4]}
        intensity={variant === "data" ? 1.4 : 0.9}
        color={variant === "studio" ? "#6afdc0" : variant === "data" ? "#52ff7f" : "#00ff88"}
      />

      <DeskObjects
        onProfileClick={onProfileClick}
        hovered={hovered}
        setHovered={setHovered}
        variant={variant}
      />
    </group>
  );
}

export function DeskScene({ onProfileClick, variant = "command" }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      camera={{ fov: 60, position: [0, 2, 8] }}
      className="h-full w-full"
    >
      <Suspense
        fallback={
          <Html center>
            <div className="loader-pulse neon-ring flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(0,245,255,0.5)] bg-[rgba(5,5,16,0.95)] text-xs font-accent uppercase tracking-[0.2em] text-[var(--neon-cyan)]">
              3D
            </div>
          </Html>
        }
      >
        <SceneWrapper onProfileClick={onProfileClick} variant={variant} />
        {!isMobile && (
          <OrbitControls
            enableDamping
            enablePan={false}
            minDistance={6}
            maxDistance={12}
            autoRotate
            autoRotateSpeed={0.6}
          />
        )}
      </Suspense>
    </Canvas>
  );
}

export default DeskScene;

