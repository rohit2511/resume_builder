import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Starfield() {
  const ref = useRef();
  const points = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 420; i += 1) {
      const spread = 12;
      arr.push(
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread
      );
    }
    return new Float32Array(arr);
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.012;
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3}>
      <PointMaterial
        transparent
        size={0.035}
        sizeAttenuation
        depthWrite={false}
        color="#7dfde0"
      />
    </Points>
  );
}

function AvatarBody({ onAboutClick }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const torsoRef = useRef();
  const leftLidRef = useRef();
  const rightLidRef = useRef();
  const mouthRef = useRef();

  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;

    groupRef.current.position.y = Math.sin(t * 1.2) * 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.35,
      0.04
    );

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.8) * 0.2 + mouse.x * 0.2;
      headRef.current.rotation.x = Math.sin(t * 1.2) * 0.04;
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = Math.sin(t * 1.8) * 0.18 - 0.12;
    }

    if (rightArmRef.current) {
      // Slight "introducing" wave motion.
      rightArmRef.current.rotation.z = Math.sin(t * 2.1) * 0.32 + 0.22;
      rightArmRef.current.rotation.x = Math.sin(t * 1.6) * 0.1;
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.z = Math.sin(t * 0.9) * 0.03;
    }

    // Soft natural blink every few seconds with variation.
    const blinkPhase = (Math.sin(t * 1.1) + Math.sin(t * 0.37 + 1.7)) * 0.5;
    const blink = Math.max(0, blinkPhase - 0.78) * 5.6;
    const lidScale = THREE.MathUtils.clamp(1 - blink, 0.08, 1);
    if (leftLidRef.current) {
      leftLidRef.current.scale.y = lidScale;
    }
    if (rightLidRef.current) {
      rightLidRef.current.scale.y = lidScale;
    }

    // Mouth micro movement to simulate speaking cadence.
    if (mouthRef.current) {
      mouthRef.current.scale.x = 1 + Math.sin(t * 2.6) * 0.03;
      mouthRef.current.scale.y = 1 + Math.sin(t * 2.6 + 0.8) * 0.16;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Ground glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]}>
        <circleGeometry args={[2.4, 64]} />
        <meshBasicMaterial
          color="#00ffc8"
          transparent
          opacity={0.23}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Torso */}
      <mesh ref={torsoRef} position={[0, -0.15, 0]}>
        <capsuleGeometry args={[0.58, 1.4, 8, 16]} />
        <meshStandardMaterial
          color="#1f2e3e"
          metalness={0.12}
          roughness={0.6}
        />
      </mesh>

      {/* Jacket highlight */}
      <mesh position={[0, -0.02, 0.44]}>
        <boxGeometry args={[0.24, 0.78, 0.05]} />
        <meshStandardMaterial color="#2b3f56" metalness={0.1} roughness={0.55} />
      </mesh>

      {/* Shoulders for more human silhouette */}
      <mesh position={[-0.54, 0.38, 0]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#24374c" metalness={0.12} roughness={0.62} />
      </mesh>
      <mesh position={[0.54, 0.38, 0]}>
        <sphereGeometry args={[0.24, 16, 16]} />
        <meshStandardMaterial color="#24374c" metalness={0.12} roughness={0.62} />
      </mesh>

      {/* Blazer lapels */}
      <mesh position={[-0.15, 0.12, 0.47]} rotation={[0.1, 0.2, -0.16]}>
        <boxGeometry args={[0.18, 0.65, 0.04]} />
        <meshStandardMaterial color="#1f3043" metalness={0.1} roughness={0.62} />
      </mesh>
      <mesh position={[0.15, 0.12, 0.47]} rotation={[0.1, -0.2, 0.16]}>
        <boxGeometry args={[0.18, 0.65, 0.04]} />
        <meshStandardMaterial color="#1f3043" metalness={0.1} roughness={0.62} />
      </mesh>

      {/* Head */}
      <mesh ref={headRef} position={[0, 1.18, 0]}>
        <sphereGeometry args={[0.42, 36, 36]} />
        <meshStandardMaterial
          color="#d0a78f"
          metalness={0.03}
          roughness={0.72}
        />
      </mesh>

      {/* Hair cap */}
      <mesh position={[0, 1.36, -0.02]}>
        <sphereGeometry args={[0.44, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.9]} />
        <meshStandardMaterial color="#1a1e28" metalness={0.08} roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.28, 0.25]}>
        <sphereGeometry args={[0.18, 18, 18, 0, Math.PI]} />
        <meshStandardMaterial color="#181b24" metalness={0.08} roughness={0.84} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.11, 1.21, 0.34]}>
        <sphereGeometry args={[0.04, 14, 14]} />
        <meshStandardMaterial color="#111521" metalness={0.1} roughness={0.5} />
      </mesh>
      <mesh position={[0.11, 1.21, 0.34]}>
        <sphereGeometry args={[0.04, 14, 14]} />
        <meshStandardMaterial color="#111521" metalness={0.1} roughness={0.5} />
      </mesh>

      {/* Eyelids for blinking */}
      <mesh ref={leftLidRef} position={[-0.11, 1.225, 0.34]}>
        <sphereGeometry args={[0.043, 12, 12]} />
        <meshStandardMaterial color="#d0a78f" metalness={0.02} roughness={0.8} />
      </mesh>
      <mesh ref={rightLidRef} position={[0.11, 1.225, 0.34]}>
        <sphereGeometry args={[0.043, 12, 12]} />
        <meshStandardMaterial color="#d0a78f" metalness={0.02} roughness={0.8} />
      </mesh>

      {/* Eyebrows */}
      <mesh position={[-0.11, 1.29, 0.31]} rotation={[0.2, 0.05, 0.06]}>
        <boxGeometry args={[0.12, 0.02, 0.03]} />
        <meshStandardMaterial color="#1a1e28" metalness={0.06} roughness={0.9} />
      </mesh>
      <mesh position={[0.11, 1.29, 0.31]} rotation={[0.2, -0.05, -0.06]}>
        <boxGeometry args={[0.12, 0.02, 0.03]} />
        <meshStandardMaterial color="#1a1e28" metalness={0.06} roughness={0.9} />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.12, 0.39]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#c79b82" metalness={0.02} roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.16, 0.36]}>
        <boxGeometry args={[0.03, 0.08, 0.02]} />
        <meshStandardMaterial color="#c79b82" metalness={0.02} roughness={0.82} />
      </mesh>

      {/* Mouth */}
      <mesh ref={mouthRef} position={[0, 1.01, 0.37]}>
        <boxGeometry args={[0.12, 0.018, 0.02]} />
        <meshStandardMaterial color="#8c5a54" metalness={0.02} roughness={0.84} />
      </mesh>

      {/* Ears */}
      <mesh position={[-0.39, 1.16, 0.02]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#d0a78f" metalness={0.03} roughness={0.72} />
      </mesh>
      <mesh position={[0.39, 1.16, 0.02]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color="#d0a78f" metalness={0.03} roughness={0.72} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 0.73, 0]}>
        <cylinderGeometry args={[0.11, 0.12, 0.24, 18]} />
        <meshStandardMaterial color="#c79b82" metalness={0.02} roughness={0.8} />
      </mesh>

      {/* Left arm */}
      <group ref={leftArmRef} position={[-0.74, 0.22, 0]}>
        <mesh>
          <capsuleGeometry args={[0.14, 0.74, 8, 16]} />
          <meshStandardMaterial
            color="#2b3f56"
            metalness={0.1}
            roughness={0.58}
          />
        </mesh>
        <mesh position={[0, -0.45, 0]}>
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshStandardMaterial color="#d0a78f" metalness={0.03} roughness={0.74} />
        </mesh>
      </group>

      {/* Right arm */}
      <group ref={rightArmRef} position={[0.74, 0.26, 0]}>
        <mesh>
          <capsuleGeometry args={[0.14, 0.72, 8, 16]} />
          <meshStandardMaterial
            color="#2b3f56"
            metalness={0.1}
            roughness={0.58}
          />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshStandardMaterial color="#d0a78f" metalness={0.03} roughness={0.74} />
        </mesh>
      </group>

      {/* Legs */}
      <group position={[-0.24, -1.18, 0]}>
        <mesh>
          <capsuleGeometry args={[0.15, 0.8, 8, 16]} />
          <meshStandardMaterial color="#1a2735" metalness={0.15} roughness={0.6} />
        </mesh>
      </group>
      <group position={[0.24, -1.18, 0]}>
        <mesh>
          <capsuleGeometry args={[0.15, 0.8, 8, 16]} />
          <meshStandardMaterial color="#1a2735" metalness={0.15} roughness={0.6} />
        </mesh>
      </group>

      {/* Space rings around avatar for blend effect */}
      <mesh position={[0, 0.2, -0.7]} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.95, 0.02, 12, 120]} />
        <meshBasicMaterial color="#00ffc8" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 0.2, -0.78]} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[2.25, 0.016, 12, 120]} />
        <meshBasicMaterial color="#2ea8ff" transparent opacity={0.38} />
      </mesh>

      {/* Lightweight floating intro text (no rectangular box) */}
      <Html
        position={[0, -1.82, 0.9]}
        transform
        distanceFactor={2.8}
        style={{ pointerEvents: "auto" }}
      >
        <div
          style={{
            width: "280px",
            color: "#e4fffb",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "11px",
            padding: "6px 10px",
            textAlign: "center",
            textShadow: "0 0 16px rgba(0,255,200,0.55)"
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "Space Mono, monospace",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontSize: "9px",
              color: "#95d9cf"
            }}
          >
            Introduction
          </p>
          <p style={{ margin: "6px 0 0", lineHeight: 1.4 }}>
            Hi, I&apos;m Rohit Soni. I build scalable data platforms, cloud-native systems, and
            high-impact DevOps automation.
          </p>
          <button
            onClick={onAboutClick}
            className="cursor-hover"
            style={{
              marginTop: "8px",
              border: "1px solid rgba(0,255,200,0.6)",
              borderRadius: "999px",
              background: "rgba(0,255,200,0.18)",
              color: "#00ffc8",
              fontSize: "10px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              padding: "5px 10px"
            }}
            aria-label="Learn more about Rohit"
          >
            Learn More
          </button>
        </div>
      </Html>
    </group>
  );
}

function AvatarWorld({ onAboutClick }) {
  return (
    <>
      <Starfield />

      <fog attach="fog" args={["#041013", 7, 17]} />
      <ambientLight intensity={0.62} />
      <directionalLight position={[3, 5, 4]} intensity={0.95} color="#d1fff4" />
      <pointLight position={[0, 2.6, 2]} intensity={1.4} color="#00ffc8" />
      <pointLight position={[-2, 1.5, -2]} intensity={1.1} color="#2ea8ff" />
      <pointLight position={[2, 1.2, -2]} intensity={0.9} color="#52ff7f" />

      <AvatarBody onAboutClick={onAboutClick} />
    </>
  );
}

export function AvatarScene({ onAboutClick }) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      camera={{ fov: 48, position: [0, 0.3, 5.6] }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
      style={{ background: "transparent" }}
    >
      <Suspense
        fallback={
          <Html center>
            <div className="loader-pulse neon-ring flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(0,255,200,0.6)] bg-[rgba(4,16,19,0.95)] text-xs font-accent uppercase tracking-[0.18em] text-[var(--neon-cyan)]">
              RS
            </div>
          </Html>
        }
      >
        <AvatarWorld onAboutClick={onAboutClick} />
        {!isMobile && (
          <OrbitControls
            enableDamping
            enablePan={false}
            minDistance={4.6}
            maxDistance={7.2}
            autoRotate
            autoRotateSpeed={0.35}
            minPolarAngle={Math.PI / 2.8}
            maxPolarAngle={Math.PI / 1.7}
          />
        )}
      </Suspense>
    </Canvas>
  );
}

export default AvatarScene;

