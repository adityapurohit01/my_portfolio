"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import SceneCanvas from "@/components/three/SceneCanvas";
import { useMotionPreference } from "@/components/MotionContext";

export type ContactChannel = "idle" | "email" | "linkedin" | "github";

function SparkMessengerRig({ channel }: { channel: ContactChannel }) {
  const bodyRef = useRef<THREE.Group>(null);
  const planeRef = useRef<THREE.Group>(null);
  const { isMotionPaused } = useMotionPreference();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const active = !isMotionPaused;

    if (bodyRef.current) {
      const targetYaw =
        channel === "email" ? -0.3 : channel === "linkedin" ? 0 : channel === "github" ? 0.3 : active ? Math.sin(t * 0.9) * 0.18 : 0;
      const excitedBob = active ? Math.sin(t * (channel === "idle" ? 2.1 : 4.2)) * 0.08 : 0;
      bodyRef.current.position.y = THREE.MathUtils.lerp(bodyRef.current.position.y, excitedBob, 0.12);
      bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, targetYaw, 0.1);
    }

    if (planeRef.current && active) {
      const speed = channel === "idle" ? 1.1 : 2.8;
      planeRef.current.position.y = 0.55 + Math.sin(t * speed) * 0.14;
      planeRef.current.position.x = 0.72 + Math.cos(t * speed * 0.8) * 0.1;
      planeRef.current.rotation.z = Math.sin(t * speed) * 0.22;
    }
  });

  const glow =
    channel === "email" ? "#34d399" : channel === "linkedin" ? "#38bdf8" : channel === "github" ? "#fb923c" : "#22d3ee";

  return (
    <group>
      <group ref={bodyRef}>
        <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.2}>
          {/* Rounded Cute Body */}
          <RoundedBox args={[0.88, 0.92, 0.76]} radius={0.34} smoothness={6}>
            <meshStandardMaterial color="#f1f5f9" roughness={0.28} metalness={0.1} />
          </RoundedBox>

          {/* Visor */}
          <RoundedBox args={[0.68, 0.38, 0.14]} radius={0.14} smoothness={4} position={[0, 0.12, 0.34]}>
            <meshPhysicalMaterial color="#090d16" roughness={0.1} metalness={0.4} clearcoat={0.9} />
          </RoundedBox>

          {/* Cheerful Eyes */}
          <mesh position={[-0.14, 0.14, 0.42]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={2.2} />
          </mesh>
          <mesh position={[0.14, 0.14, 0.42]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={2.2} />
          </mesh>

          {/* Little Arms */}
          <mesh position={[-0.54, -0.04, 0.05]} rotation={[0, 0, 0.35]}>
            <capsuleGeometry args={[0.1, 0.22, 8, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.3} />
          </mesh>
          <mesh position={[0.54, 0.08, 0.1]} rotation={[0, 0, -0.65]}>
            <capsuleGeometry args={[0.1, 0.22, 8, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.3} />
          </mesh>

          {/* Top Beacon Antenna */}
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.22, 10]} />
            <meshStandardMaterial color="#64748b" metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={2} />
          </mesh>
        </Float>
      </group>

      {/* Stylized 3D Paper-Plane / Signal Dart */}
      <group ref={planeRef} position={[0.72, 0.55, 0.2]} rotation={[0.2, -0.5, 0.35]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.18, 0.46, 3]} />
          <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={1.1} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}

export default function ContactMascotScene({ channel = "idle" }: { channel?: ContactChannel }) {
  return (
    <div className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-cyan-300/15 bg-black/40 sm:h-[250px]">
      <SceneCanvas cameraPosition={[0, 0.25, 3.3]} fov={36} shadowY={-0.95}>
        <SparkMessengerRig channel={channel} />
      </SceneCanvas>
      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-zinc-400">
        <span>Spark · Dispatch Ready</span>
        <span className="text-cyan-300">{channel === "idle" ? "hover a channel" : `routing -> ${channel}`}</span>
      </div>
    </div>
  );
}
