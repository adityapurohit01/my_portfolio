"use client";

import { createContext, useContext, useState, useSyncExternalStore } from "react";

type MotionContextValue = {
  isMotionPaused: boolean;
  prefersReducedMotion: boolean;
  toggleMotion: () => void;
};

const MotionContext = createContext<MotionContextValue>({
  isMotionPaused: false,
  prefersReducedMotion: false,
  toggleMotion: () => {},
});

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  const isMotionPaused = userPaused !== null ? userPaused : prefersReducedMotion;

  const toggleMotion = () => {
    setUserPaused((prev) => !(prev !== null ? prev : prefersReducedMotion));
  };

  return (
    <MotionContext.Provider value={{ isMotionPaused, prefersReducedMotion, toggleMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
