"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import SceneCanvas from "@/components/three/SceneCanvas";
import { useMotionPreference } from "@/components/MotionContext";

export type HeroCtaIntent = "idle" | "systems" | "github" | "resume";

type AdiBotProps = {
  ctaIntent?: HeroCtaIntent;
  pointerOffset: { x: number; y: number };
  waveTrigger: number;
  mood: "curious" | "happy" | "focused";
  onBotClick: () => void;
};

function AdiBotRig({ ctaIntent = "idle", pointerOffset, waveTrigger, mood, onBotClick }: AdiBotProps) {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const antennaRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const orbiterRef = useRef<THREE.Group>(null);
  const hopTimer = useRef(0);
  const lastWave = useRef(waveTrigger);
  const { isMotionPaused } = useMotionPreference();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (waveTrigger !== lastWave.current) {
      lastWave.current = waveTrigger;
      hopTimer.current = 1.15;
    }
    if (hopTimer.current > 0) {
      hopTimer.current = Math.max(0, hopTimer.current - delta);
    }

    const active = !isMotionPaused;
    const hopArc = hopTimer.current > 0 ? Math.sin((hopTimer.current / 1.15) * Math.PI) * 0.42 : 0;

    if (rootRef.current) {
      const idleBob = active ? Math.sin(t * 2.1) * 0.08 : 0;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, -0.1 + idleBob + hopArc, 0.14);

      const intentYaw =
        ctaIntent === "systems"
          ? -0.25
          : ctaIntent === "github"
            ? -0.15
            : ctaIntent === "resume"
              ? 0.2
              : pointerOffset.x * 0.22;

      const spinBonus = hopTimer.current > 0 ? Math.sin((hopTimer.current / 1.15) * Math.PI * 2) * 0.35 : 0;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, intentYaw + spinBonus, 0.08);
    }

    if (headRef.current) {
      const targetYaw = pointerOffset.x * 0.38;
      const targetPitch = -pointerOffset.y * 0.22 + (ctaIntent !== "idle" ? 0.08 : 0);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, 0.12);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetPitch, 0.12);
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        mood === "curious" ? 0.06 : mood === "happy" ? -0.05 : 0,
        0.08
      );
    }

    if (rightArmRef.current) {
      const isWaving = hopTimer.current > 0 || ctaIntent !== "idle";
      const waveAngle = isWaving && active ? 1.85 + Math.sin(t * 11) * 0.45 : 0.28 + (active ? Math.sin(t * 2.1 + 1) * 0.12 : 0);
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, waveAngle, 0.16);
    }

    if (leftArmRef.current) {
      const holdAngle = -0.35 + (active ? Math.sin(t * 1.8) * 0.08 : 0);
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, holdAngle, 0.12);
    }

    if (antennaRef.current && active) {
      antennaRef.current.rotation.z = Math.sin(t * 3.4) * 0.12 - pointerOffset.x * 0.14;
      antennaRef.current.rotation.x = Math.cos(t * 2.6) * 0.08;
    }

    // Natural eye blink & mood squint
    const blinkCycle = t % 3.6;
    const isBlinking = active && blinkCycle > 3.45;
    const scaleY = isBlinking ? 0.12 : mood === "happy" ? 0.58 : mood === "focused" ? 0.72 : 1.0;

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, scaleY, 0.3);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, scaleY, 0.3);
      const eyeShiftX = pointerOffset.x * 0.04;
      const eyeShiftY = pointerOffset.y * 0.03;
      leftEyeRef.current.position.x = -0.22 + eyeShiftX;
      rightEyeRef.current.position.x = 0.22 + eyeShiftX;
      leftEyeRef.current.position.y = 0.05 + eyeShiftY;
      rightEyeRef.current.position.y = 0.05 + eyeShiftY;
    }

    if (orbiterRef.current && active) {
      orbiterRef.current.rotation.y = t * 0.65;
    }
  });

  const accentColor = mood === "happy" ? "#34d399" : mood === "focused" ? "#fb923c" : "#22d3ee";

  return (
    <group
      ref={rootRef}
      position={[0, -0.1, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onBotClick();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Head Group */}
      <group ref={headRef} position={[0, 0.72, 0]}>
        {/* Outer Cartoon Ceramic Head */}
        <RoundedBox args={[1.28, 1.02, 1.02]} radius={0.34} smoothness={6}>
          <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.12} />
        </RoundedBox>

        {/* Side Ear Pods */}
        <mesh position={[-0.69, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.19, 0.19, 0.14, 24]} />
          <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.45} />
        </mesh>
        <mesh position={[0.69, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.19, 0.19, 0.14, 24]} />
          <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.45} />
        </mesh>
        <mesh position={[-0.77, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[0.77, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.6} />
        </mesh>

        {/* Glossy Dark Visor Face */}
        <RoundedBox args={[1.04, 0.68, 0.18]} radius={0.2} smoothness={5} position={[0, -0.01, 0.46]}>
          <meshPhysicalMaterial color="#090d16" roughness={0.12} metalness={0.35} clearcoat={0.9} clearcoatRoughness={0.1} />
        </RoundedBox>

        {/* Expressive Glowing Eyes */}
        <mesh ref={leftEyeRef} position={[-0.22, 0.05, 0.56]}>
          <capsuleGeometry args={[0.075, 0.09, 10, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2.4} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.22, 0.05, 0.56]}>
          <capsuleGeometry args={[0.075, 0.09, 10, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2.4} />
        </mesh>

        {/* Cute Mouth / Status Smile Bar */}
        <RoundedBox args={[0.22, 0.045, 0.04]} radius={0.02} smoothness={3} position={[0, -0.17, 0.56]}>
          <meshStandardMaterial color="#94a3b8" emissive={accentColor} emissiveIntensity={0.65} />
        </RoundedBox>

        {/* Spring Antenna */}
        <group ref={antennaRef} position={[0, 0.51, -0.04]}>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.025, 0.032, 0.32, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial color="#fb923c" emissive="#fb923c" emissiveIntensity={1.8} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Neck Collar */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.22, 0.25, 0.14, 24]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Rounded Cartoon Torso */}
      <group position={[0, -0.34, 0]}>
        <RoundedBox args={[0.94, 0.84, 0.72]} radius={0.28} smoothness={6}>
          <meshStandardMaterial color="#f1f5f9" roughness={0.3} metalness={0.1} />
        </RoundedBox>

        {/* Chest Core Badge */}
        <RoundedBox args={[0.42, 0.32, 0.08]} radius={0.08} smoothness={4} position={[0, 0.06, 0.35]}>
          <meshStandardMaterial color="#0f172a" roughness={0.25} metalness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.06, 0.4]}>
          <torusGeometry args={[0.085, 0.022, 12, 24]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2.1} />
        </mesh>

        {/* Backpack Compute Module */}
        <RoundedBox args={[0.62, 0.56, 0.22]} radius={0.12} smoothness={4} position={[0, 0.04, -0.4]}>
          <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.35} />
        </RoundedBox>

        {/* Left Arm + Floating Holo-Terminal */}
        <group ref={leftArmRef} position={[-0.6, 0.16, 0]}>
          <mesh position={[0, -0.22, 0]} rotation={[0, 0, 0.12]}>
            <capsuleGeometry args={[0.12, 0.26, 10, 16]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.32} />
          </mesh>
          <mesh position={[-0.08, -0.45, 0.16]}>
            <sphereGeometry args={[0.13, 18, 18]} />
            <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.4} />
          </mesh>
          {/* Mini Holo Tablet */}
          <RoundedBox args={[0.36, 0.26, 0.04]} radius={0.04} smoothness={3} position={[-0.14, -0.38, 0.38]} rotation={[-0.35, 0.45, 0]}>
            <meshStandardMaterial color="#082f49" emissive="#22d3ee" emissiveIntensity={0.85} roughness={0.2} />
          </RoundedBox>
        </group>

        {/* Right Waving Arm */}
        <group ref={rightArmRef} position={[0.6, 0.16, 0]}>
          <mesh position={[0, -0.22, 0]} rotation={[0, 0, -0.12]}>
            <capsuleGeometry args={[0.12, 0.26, 10, 16]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.32} />
          </mesh>
          <mesh position={[0.06, -0.45, 0.06]}>
            <sphereGeometry args={[0.13, 18, 18]} />
            <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.4} />
          </mesh>
        </group>
      </group>

      {/* Stubby Cartoon Hover Boots */}
      <group position={[0, -0.88, 0]}>
        <RoundedBox args={[0.28, 0.2, 0.42]} radius={0.09} smoothness={4} position={[-0.22, 0, 0.04]}>
          <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.28, 0.2, 0.42]} radius={0.09} smoothness={4} position={[0.22, 0, 0.04]}>
          <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.45} />
        </RoundedBox>
        {/* Subtle Hover Thruster Glow Ring */}
        <mesh position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.018, 12, 36]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.5} transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Orbiting Cartoon Props (Data Cube + Amber Node) */}
      <group ref={orbiterRef} position={[0, 0.15, 0]}>
        <Float speed={2} rotationIntensity={0.8} floatIntensity={0.35}>
          <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.05} smoothness={3} position={[1.38, 0.45, 0.2]}>
            <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.9} roughness={0.25} />
          </RoundedBox>
        </Float>
        <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.4}>
          <mesh position={[-1.35, -0.15, -0.15]}>
            <icosahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial color="#fb923c" emissive="#ea580c" emissiveIntensity={0.85} roughness={0.25} />
          </mesh>
        </Float>
      </group>
    </group>
  );
}

const quips = [
  "Hi! I'm Adi-Bot. Click me or hover any CTA!",
  "8 systems verified · 4 live deployments online.",
  "Clipu: 7-stage video pipeline + Hinglish karaoke.",
  "Pip handles failure-recovery below in /how-i-build.",
  "Tip: Press ⌘K anywhere to jump to any system.",
];

export default function AdiBotCharacter({ ctaIntent = "idle" }: { ctaIntent?: HeroCtaIntent }) {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [waveTrigger, setWaveTrigger] = useState(1);
  const [quipIndex, setQuipIndex] = useState(0);
  const [mood, setMood] = useState<"curious" | "happy" | "focused">("curious");

  const handleBotInteract = () => {
    setWaveTrigger((v) => v + 1);
    setQuipIndex((v) => (v + 1) % quips.length);
    setMood((m) => (m === "curious" ? "happy" : m === "happy" ? "focused" : "curious"));
  };

  const activeMessage =
    ctaIntent === "systems"
      ? "Jumping to 8 flagship AI systems & live apps →"
      : ctaIntent === "github"
        ? "Opening github.com/adityapurohit01 repositories →"
        : ctaIntent === "resume"
          ? "Downloading Aditya_purohit_2026.pdf →"
          : quips[quipIndex];

  return (
    <div
      className="relative flex h-[310px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0b1018] via-[#08090d] to-[#060608] sm:h-[340px]"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        setPointerOffset({ x, y });
      }}
      onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
    >
      {/* Subtle Studio Backdrop Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Top HUD Speech Bubble */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 pt-3">
        <div className="flex max-w-[78%] items-center gap-2 rounded-xl border border-cyan-300/20 bg-black/70 px-3 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-300" aria-hidden="true" />
          <p className="truncate font-mono text-[10px] text-cyan-100 sm:text-[11px]">{activeMessage}</p>
        </div>
        <span className="rounded-md border border-white/10 bg-black/60 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-zinc-400">
          3D · {mood}
        </span>
      </div>

      {/* 3D Canvas */}
      <div className="relative h-full w-full flex-1">
        <SceneCanvas cameraPosition={[0, 0.28, 3.9]} fov={35} shadowY={-1.18}>
          <AdiBotRig
            ctaIntent={ctaIntent}
            pointerOffset={pointerOffset}
            waveTrigger={waveTrigger}
            mood={mood}
            onBotClick={handleBotInteract}
          />
        </SceneCanvas>
      </div>

      {/* Accessible Interactive Controls */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 bg-black/65 px-3.5 py-2 backdrop-blur-md">
        <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
          Adi-Bot · move cursor or click character
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleBotInteract}
            className="rounded-lg border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200 transition hover:bg-cyan-300/20"
          >
            Wave / Next tip
          </button>
        </div>
      </div>
    </div>
  );
}
