"use client";

import dynamic from "next/dynamic";
import type { HeroCtaIntent } from "@/components/three/AdiBotCharacter";
import type { ContactChannel } from "@/components/three/ContactMascotScene";

export const AdiBotStage = dynamic<{ ctaIntent?: HeroCtaIntent }>(
  () => import("@/components/three/AdiBotCharacter"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[310px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#08090d] sm:h-[340px]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Initializing 3D Adi-Bot...
        </span>
      </div>
    ),
  }
);

export const PipelineWalkerStage = dynamic(
  () => import("@/components/three/PipelineWalkerScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[390px] w-full items-center justify-center rounded-2xl border border-white/10 bg-[#08090d]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Loading 3D Architecture Sandbox...
        </span>
      </div>
    ),
  }
);

export const ContactMascotStage = dynamic<{ channel?: ContactChannel }>(
  () => import("@/components/three/ContactMascotScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[220px] w-full items-center justify-center rounded-2xl border border-white/10 bg-black/40 sm:h-[250px]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Loading 3D Spark...
        </span>
      </div>
    ),
  }
);
