"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import SceneCanvas from "@/components/three/SceneCanvas";
import { useMotionPreference } from "@/components/MotionContext";

export type PipelineStage = {
  id: string;
  short: string;
  label: string;
  boundary: string;
  detail: string;
};

export const pipelineStages: PipelineStage[] = [
  {
    id: "model",
    short: "01",
    label: "Model Call",
    boundary: "Probabilistic Boundary",
    detail: "LLM / VLM produces structured proposal or plan — never granted direct write/exec authority.",
  },
  {
    id: "context",
    short: "02",
    label: "Context Boundary",
    boundary: "Scoped & Sanitized",
    detail: "Untrusted retrieved chunks, DOM nodes, and stale logs are filtered and budgeted before entry.",
  },
  {
    id: "state",
    short: "03",
    label: "State Machine",
    boundary: "Explicit Transitions",
    detail: "Deterministic state transitions (IDLE → PLANNING → APPROVAL → CODING) prevent silent drift.",
  },
  {
    id: "tools",
    short: "04",
    label: "Tool Side Effect",
    boundary: "Isolated & Guarded",
    detail: "File edits, sandboxed terminal commands, or framework-aware DOM setters run behind typed contracts.",
  },
  {
    id: "verify",
    short: "05",
    label: "Verification Gate",
    boundary: "Empirical Assertion",
    detail: "Build/test runs or post-action DOM assertions validate reality instead of trusting model claims.",
  },
  {
    id: "commit",
    short: "06",
    label: "Recovery / Commit",
    boundary: "Telemetry & Provenance",
    detail: "Verified state commits with telemetry; failures prune stale context and route cleanly to retry.",
  },
];

const NODE_POSITIONS: [number, number, number][] = [
  [-2.35, -0.35, 0.25],
  [-1.4, -0.2, -0.15],
  [-0.45, -0.05, -0.3],
  [0.5, -0.05, -0.3],
  [1.45, -0.2, -0.15],
  [2.35, -0.35, 0.25],
];

type SimMode = "idle" | "happy" | "failure";

function PipDroneRig({
  activeIndex,
  simMode,
  failureFlash,
  onSelectNode,
}: {
  activeIndex: number;
  simMode: SimMode;
  failureFlash: boolean;
  onSelectNode: (idx: number) => void;
}) {
  const droneRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const { isMotionPaused } = useMotionPreference();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const target = NODE_POSITIONS[activeIndex] ?? NODE_POSITIONS[0];
    const active = !isMotionPaused;

    if (droneRef.current) {
      const hover = active ? Math.sin(t * 3.2) * 0.08 : 0;
      droneRef.current.position.x = THREE.MathUtils.lerp(droneRef.current.position.x, target[0], 0.1);
      droneRef.current.position.y = THREE.MathUtils.lerp(droneRef.current.position.y, target[1] + 0.62 + hover, 0.12);
      droneRef.current.position.z = THREE.MathUtils.lerp(droneRef.current.position.z, target[2], 0.1);

      const dx = target[0] - droneRef.current.position.x;
      droneRef.current.rotation.z = THREE.MathUtils.lerp(droneRef.current.rotation.z, -dx * 0.24, 0.12);
      droneRef.current.rotation.y = THREE.MathUtils.lerp(
        droneRef.current.rotation.y,
        failureFlash && active ? Math.sin(t * 24) * 0.32 : dx * 0.3,
        0.18
      );
    }

    if (headRef.current && active) {
      headRef.current.rotation.x = Math.sin(t * 2.4) * 0.06;
    }

    if (cubeRef.current && active) {
      cubeRef.current.rotation.y = t * 1.6;
      cubeRef.current.rotation.x = t * 0.9;
    }
  });

  const packetColor = failureFlash ? "#fb7185" : simMode === "happy" && activeIndex === 5 ? "#34d399" : "#22d3ee";

  return (
    <group position={[0, -0.05, 0]}>
      {/* Connecting Conduit Rails */}
      {NODE_POSITIONS.slice(0, -1).map((pos, i) => {
        const next = NODE_POSITIONS[i + 1];
        const mid: [number, number, number] = [
          (pos[0] + next[0]) / 2,
          (pos[1] + next[1]) / 2,
          (pos[2] + next[2]) / 2,
        ];
        const dx = next[0] - pos[0];
        const dy = next[1] - pos[1];
        const dz = next[2] - pos[2];
        const length = Math.hypot(dx, dy, dz);
        const yaw = -Math.atan2(dz, dx);
        const lit = i < activeIndex;
        return (
          <mesh key={i} position={mid} rotation={[0, yaw, Math.atan2(dy, Math.hypot(dx, dz))]}>
            <boxGeometry args={[length, 0.035, 0.05]} />
            <meshStandardMaterial
              color={lit ? "#22d3ee" : "#1e293b"}
              emissive={lit ? "#0891b2" : "#000000"}
              emissiveIntensity={lit ? 1.2 : 0}
            />
          </mesh>
        );
      })}

      {/* 6 Architectural Station Pedestals */}
      {NODE_POSITIONS.map((pos, idx) => {
        const isCurrent = idx === activeIndex;
        const isPast = idx < activeIndex;
        const nodeAccent =
          isCurrent && failureFlash
            ? "#fb7185"
            : isCurrent
              ? "#22d3ee"
              : isPast
                ? "#34d399"
                : "#334155";
        return (
          <group
            key={pipelineStages[idx].id}
            position={pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode(idx);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <RoundedBox args={[0.64, 0.24, 0.56]} radius={0.07} smoothness={4}>
              <meshStandardMaterial color={isCurrent ? "#0f172a" : "#090b10"} roughness={0.35} metalness={0.45} />
            </RoundedBox>
            <mesh position={[0, 0.13, 0]}>
              <cylinderGeometry args={[0.2, 0.24, 0.04, 24]} />
              <meshStandardMaterial color={nodeAccent} emissive={nodeAccent} emissiveIntensity={isCurrent ? 1.8 : 0.7} />
            </mesh>
          </group>
        );
      })}

      {/* Pip: The 3D Cartoon Builder Drone */}
      <group ref={droneRef} position={[NODE_POSITIONS[0][0], NODE_POSITIONS[0][1] + 0.62, NODE_POSITIONS[0][2]]}>
        {/* Rounded Capsule Body */}
        <group ref={headRef}>
          <RoundedBox args={[0.58, 0.52, 0.52]} radius={0.22} smoothness={5}>
            <meshStandardMaterial color="#f8fafc" roughness={0.28} metalness={0.12} />
          </RoundedBox>

          {/* Warm Amber Cartoon Builder Cap */}
          <mesh position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.27, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#fb923c" roughness={0.3} metalness={0.15} />
          </mesh>
          <mesh position={[0, 0.24, 0.18]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[0.38, 0.04, 0.22]} />
            <meshStandardMaterial color="#f97316" roughness={0.3} />
          </mesh>

          {/* Glossy Visor & Eyes */}
          <RoundedBox args={[0.44, 0.24, 0.08]} radius={0.08} smoothness={4} position={[0, 0.02, 0.24]}>
            <meshStandardMaterial color="#090d16" roughness={0.12} metalness={0.4} />
          </RoundedBox>
          <mesh position={[-0.1, 0.03, 0.29]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial color={packetColor} emissive={packetColor} emissiveIntensity={2.2} />
          </mesh>
          <mesh position={[0.1, 0.03, 0.29]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial color={packetColor} emissive={packetColor} emissiveIntensity={2.2} />
          </mesh>

          {/* Mini Side Thruster Pods */}
          <mesh position={[-0.35, -0.02, 0]}>
            <capsuleGeometry args={[0.075, 0.14, 8, 12]} />
            <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.5} />
          </mesh>
          <mesh position={[0.35, -0.02, 0]}>
            <capsuleGeometry args={[0.075, 0.14, 8, 12]} />
            <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.5} />
          </mesh>
        </group>

        {/* Carried Payload Data Cube */}
        <mesh ref={cubeRef} position={[0, -0.36, 0.18]}>
          <boxGeometry args={[0.17, 0.17, 0.17]} />
          <meshStandardMaterial color={packetColor} emissive={packetColor} emissiveIntensity={1.6} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

export default function PipelineWalkerScene() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [simMode, setSimMode] = useState<SimMode>("idle");
  const [failureFlash, setFailureFlash] = useState(false);
  const [simLog, setSimLog] = useState("Click any stage or run a simulation to watch Pip traverse the boundary.");
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runHappyPath = () => {
    clearTimers();
    setSimMode("happy");
    setFailureFlash(false);
    setActiveIndex(0);
    setSimLog("[happy-path] Model proposes patch -> entering Context Boundary...");

    const messages = [
      "[01] Model proposal received (untrusted until verified).",
      "[02] Context Boundary stripped stale state & enforced budget.",
      "[03] State Machine transitioned: PLANNING -> APPROVAL -> CODING.",
      "[04] Tool executed inside isolated sandbox.",
      "[05] Verification Gate: build + tests PASSED.",
      "[06] Committed with full telemetry & provenance.",
    ];

    pipelineStages.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setActiveIndex(idx);
        setSimLog(messages[idx]);
      }, idx * 700);
      timersRef.current.push(id);
    });
  };

  const runFailureRecovery = () => {
    clearTimers();
    setSimMode("failure");
    setFailureFlash(false);
    setActiveIndex(0);
    setSimLog("[fault-injection] Dispatching request toward Verification Gate...");

    const sequence: Array<{ delay: number; index: number; fail: boolean; log: string }> = [
      { delay: 0, index: 0, fail: false, log: "[01] Model emitted plausible-looking patch." },
      { delay: 550, index: 2, fail: false, log: "[03] State Machine entered CODING." },
      { delay: 1100, index: 3, fail: false, log: "[04] Tool wrote file & invoked test runner." },
      { delay: 1650, index: 4, fail: true, log: "[05] FAIL: Type assertion failed at Verify Gate! Triggering recovery..." },
      { delay: 2550, index: 1, fail: false, log: "[RECOVERY] Pip pruned stale context & captured error trace." },
      { delay: 3250, index: 3, fail: false, log: "[RETRY] Re-applying corrected patch in sandbox..." },
      { delay: 3950, index: 4, fail: false, log: "[05] PASS: Verification Gate confirmed application state!" },
      { delay: 4550, index: 5, fail: false, log: "[06] Safely committed after deterministic recovery." },
    ];

    sequence.forEach((step) => {
      const id = window.setTimeout(() => {
        setActiveIndex(step.index);
        setFailureFlash(step.fail);
        setSimLog(step.log);
      }, step.delay);
      timersRef.current.push(id);
    });
  };

  const activeStage = pipelineStages[activeIndex];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08090d]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/40 px-4 py-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
            Interactive 3D Boundary · Pip
          </span>
          <p className="mt-0.5 font-mono text-[11px] text-zinc-400">{simLog}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={runHappyPath}
            className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200 transition hover:bg-cyan-300/20"
          >
            Simulate Request
          </button>
          <button
            type="button"
            onClick={runFailureRecovery}
            className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-200 transition hover:bg-amber-400/20"
          >
            Inject Failure
          </button>
        </div>
      </div>

      {/* 3D Stage */}
      <div className="h-[250px] w-full sm:h-[280px]">
        <SceneCanvas cameraPosition={[0, 1.15, 5.4]} fov={34} shadowY={-0.65}>
          <PipDroneRig
            activeIndex={activeIndex}
            simMode={simMode}
            failureFlash={failureFlash}
            onSelectNode={(idx) => {
              clearTimers();
              setSimMode("idle");
              setFailureFlash(false);
              setActiveIndex(idx);
              setSimLog(`[${pipelineStages[idx].short}] Inspecting ${pipelineStages[idx].label}: ${pipelineStages[idx].boundary}`);
            }}
          />
        </SceneCanvas>
      </div>

      {/* Accessible Stage Selector + Active Stage Contract */}
      <div className="border-t border-white/10 bg-[#070709] p-4">
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
          {pipelineStages.map((stage, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  clearTimers();
                  setSimMode("idle");
                  setFailureFlash(false);
                  setActiveIndex(idx);
                  setSimLog(`[${stage.short}] Inspecting ${stage.label}: ${stage.boundary}`);
                }}
                className={
                  "rounded-xl border px-2.5 py-2 text-left transition " +
                  (selected && failureFlash
                    ? "border-rose-400/50 bg-rose-400/10 text-rose-100"
                    : selected
                      ? "border-cyan-300/50 bg-cyan-300/10 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-200")
                }
              >
                <div className="font-mono text-[9px] text-cyan-300">{stage.short}</div>
                <div className="mt-0.5 truncate text-xs font-medium">{stage.label}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-black/50 p-3.5 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
              {activeStage.short} · {activeStage.boundary}
            </div>
            <p className="mt-1 text-xs leading-6 text-zinc-300 sm:text-sm">{activeStage.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
