"use client";

import React, { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Lightformer, Environment } from "@react-three/drei";
import { useMotionPreference } from "@/components/MotionContext";

type ErrorBoundaryState = { hasError: boolean };

class WebGLErrorBoundary extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;
function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGLSupport = Boolean(
      window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function getServerWebGLSnapshot(): boolean {
  return true;
}

function subscribeNoop() {
  return () => {};
}

type SceneCanvasProps = {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  fallback?: React.ReactNode;
  shadowY?: number;
};

export default function SceneCanvas({
  children,
  cameraPosition = [0, 0.55, 4.4],
  fov = 36,
  className = "h-full w-full",
  fallback,
  shadowY = -1.35,
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const webglReady = useSyncExternalStore(subscribeNoop, getWebGLSnapshot, getServerWebGLSnapshot);
  const { isMotionPaused } = useMotionPreference();

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const defaultFallback = (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#08090d] p-6 text-center">
      <div className="space-y-2">
        <div className="mx-auto h-12 w-12 rounded-2xl border border-cyan-300/30 bg-cyan-300/10" />
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">3D Companion Ready</p>
        <p className="text-xs text-zinc-600">Interactive hardware-accelerated viewport</p>
      </div>
    </div>
  );

  if (webglReady === false) {
    return <div className={className}>{fallback ?? defaultFallback}</div>;
  }

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      <WebGLErrorBoundary fallback={fallback ?? defaultFallback}>
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView && !isMotionPaused ? "always" : "demand"}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[3.5, 5, 4]} intensity={1.75} color="#fff7ed" />
          <pointLight position={[-3.2, 2.2, 2.6]} intensity={2.2} color="#22d3ee" />
          <pointLight position={[2.8, -1.2, -2.5]} intensity={1.3} color="#fb923c" />

          <Environment resolution={128}>
            <Lightformer form="rect" intensity={1.8} position={[0, 4, 2]} scale={[6, 2, 1]} color="#e0f2fe" />
            <Lightformer form="ring" intensity={1.4} position={[-4, 1, 2]} scale={3} color="#22d3ee" />
            <Lightformer form="circle" intensity={1.1} position={[4, 0, -2]} scale={2.5} color="#fdba74" />
          </Environment>

          {children}

          <ContactShadows
            position={[0, shadowY, 0]}
            opacity={0.42}
            scale={6}
            blur={2.2}
            far={3}
            color="#020617"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
