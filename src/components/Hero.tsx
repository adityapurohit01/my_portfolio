"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Github, Sparkles } from "lucide-react";
import LiveTerminal from "@/components/LiveTerminal";
import { AdiBotStage } from "@/components/three/ThreeStages";
import type { HeroCtaIntent } from "@/components/three/AdiBotCharacter";

export default function Hero() {
  const [ctaIntent, setCtaIntent] = useState<HeroCtaIntent>("idle");

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-400/[0.08] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-400/[0.05] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-10 px-4 pb-20 pt-28 sm:gap-12 sm:px-6 sm:pb-24 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <div className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 sm:text-[11px] sm:tracking-[0.2em]">
            <span className="text-cyan-300">/aditya-purohit</span>
            <span>AI Systems Engineer</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-500">v2027.01</span>
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]">
            Building AI systems that survive contact with reality.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:mt-7 sm:text-lg sm:leading-8">
            Autonomous agents, multi-tenant AI video pipelines, multimodal retrieval, browser automation, and deterministic boundaries around probabilistic models.
          </p>

          <div className="mt-8 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap">
            <Link
              href="#projects"
              onMouseEnter={() => setCtaIntent("systems")}
              onMouseLeave={() => setCtaIntent("idle")}
              onFocus={() => setCtaIntent("systems")}
              onBlur={() => setCtaIntent("idle")}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-200 sm:w-auto"
            >
              Inspect 8 systems <ArrowUpRight size={15} />
            </Link>
            <a
              href="https://clipu.amplify.app"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCtaIntent("systems")}
              onMouseLeave={() => setCtaIntent("idle")}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-400/20 sm:w-auto"
            >
              <Sparkles size={14} /> Flagship: Clipu Live
            </a>
            <a
              href="https://github.com/adityapurohit01"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCtaIntent("github")}
              onMouseLeave={() => setCtaIntent("idle")}
              onFocus={() => setCtaIntent("github")}
              onBlur={() => setCtaIntent("idle")}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-200 sm:w-auto"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href="/Aditya_purohit_2026.pdf"
              download
              onMouseEnter={() => setCtaIntent("resume")}
              onMouseLeave={() => setCtaIntent("idle")}
              onFocus={() => setCtaIntent("resume")}
              onBlur={() => setCtaIntent("idle")}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 sm:w-auto"
            >
              <Download size={15} /> Resume
            </a>
          </div>

          <div className="mt-9 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:mt-11 sm:grid-cols-4">
            <div className="bg-[#08080a] p-3.5 sm:p-4">
              <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">base</div>
              <div className="mt-1 text-sm font-medium text-white">Taiwan · NTU</div>
            </div>
            <div className="bg-[#08080a] p-3.5 sm:p-4">
              <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">experience</div>
              <div className="mt-1 text-sm font-medium text-white">Info Edge · DRDO</div>
            </div>
            <div className="bg-[#08080a] p-3.5 sm:p-4">
              <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">deployments</div>
              <div className="mt-1 text-sm font-medium text-emerald-300">4 Live · 13 Repos</div>
            </div>
            <div className="bg-[#08080a] p-3.5 sm:p-4">
              <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">wins</div>
              <div className="mt-1 text-sm font-medium text-cyan-300">4× 1st · 7 Honors</div>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          {/* Cropped LinkedIn Portrait Operator Card */}
          <div className="spotlight-card grid grid-cols-[96px_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.03] p-3.5 shadow-2xl shadow-black/40 sm:grid-cols-[118px_minmax(0,1fr)] sm:p-4">
            <div className="relative aspect-[15/16] w-full overflow-hidden rounded-xl border border-cyan-300/20 bg-zinc-950 shadow-lg">
              <picture>
                <source srcSet="/adi-profile.webp" type="image/webp" />
                <img
                  src="/adi-profile.jpg"
                  alt="Aditya Purohit portrait"
                  width={880}
                  height={938}
                  fetchPriority="high"
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">operator</span>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                  IEEE GCON &apos;26
                </span>
              </div>
              <div className="mt-1.5 truncate text-lg font-semibold text-white sm:text-xl">Aditya Purohit</div>
              <p className="mt-1 text-xs leading-5 text-zinc-400 sm:text-sm sm:leading-6">
                AI systems architect building stateful agents, multimodal video pipelines &amp; grounded RAG.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[9px] text-zinc-400 sm:text-[10px]">
                <span className="rounded border border-white/10 bg-black/40 px-2 py-0.5">Python</span>
                <span className="rounded border border-white/10 bg-black/40 px-2 py-0.5">TypeScript</span>
                <span className="rounded border border-white/10 bg-black/40 px-2 py-0.5">LangGraph</span>
                <span className="rounded border border-white/10 bg-black/40 px-2 py-0.5">FFmpeg / AI</span>
              </div>
            </div>
          </div>

          {/* Interactive 3D Cartoon Companion */}
          <AdiBotStage ctaIntent={ctaIntent} />

          <LiveTerminal />
        </div>
      </div>
    </section>
  );
}
