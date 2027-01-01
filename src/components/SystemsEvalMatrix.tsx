"use client";

import { useState } from "react";

const rows = [
  {
    system: "Clipu",
    eval: "Atomic credit reservation & refund",
    value: "VERIFIED",
    method: "anti-TOCTOU pre-flight lock + orphan sweep",
    next: "7-stage pipeline · live SaaS",
  },
  {
    system: "Clipu",
    eval: "Single-pass FFmpeg + HarfBuzz render",
    value: "VERIFIED",
    method: "libass karaoke + -14 LUFS two-pass",
    next: "179.5s ceiling enforced",
  },
  {
    system: "AI Builder",
    eval: "State transition assertions",
    value: "VERIFIED",
    method: "explicit state machine + guarded transitions",
    next: "34/34 deterministic tests",
  },
  {
    system: "AI Builder",
    eval: "Recovery loop",
    value: "INSTRUMENTED",
    method: "failure context -> patch -> verify",
    next: "5 workflow phases · 4 tool classes",
  },
  {
    system: "Info Edge Sarthi",
    eval: "HITL CRM write boundary",
    value: "VERIFIED",
    method: "8-agent LangGraph + explicit partner sign-off",
    next: "14-section live blueprint",
  },
  {
    system: "IntelliForm",
    eval: "Framework-aware coverage",
    value: "VERIFIED",
    method: "React / Vue / Angular / vanilla paths",
    next: "4 framework strategies · 18+ fields",
  },
  {
    system: "Agentic Dating",
    eval: "Causality & planted-truth ablation",
    value: "VERIFIED",
    method: "mock harness + SQLite/FTS5 evidence",
    next: "Δ48 pts · 6/6 top-3 · 16 rank shifts",
  },
  {
    system: "Cross-system",
    eval: "Execution telemetry & qualitative rubric",
    value: "CALIBRATING",
    method: "wall-clock + provider usage + LLM judge",
    next: "P50 / P95 telemetry hooks",
  },
];

const systemFilters = ["All", "Clipu", "AI Builder", "Info Edge Sarthi", "IntelliForm", "Agentic Dating"] as const;

export default function SystemsEvalMatrix() {
  const [selectedSystem, setSelectedSystem] = useState<(typeof systemFilters)[number]>("All");
  const activeCount = rows.filter((row) => row.value === "VERIFIED" || row.value === "INSTRUMENTED").length;
  const visibleRows = selectedSystem === "All" ? rows : rows.filter((row) => row.system === selectedSystem);

  return (
    <section className="border-y border-white/10 bg-[#060608]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300">/evals</p>
              <span className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                {activeCount}/{rows.length} evaluation signals active
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Evaluation is part of the system.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
              Deterministic assertions validate state and side effects; telemetry captures execution cost and latency; qualitative judges sit behind explicit rubrics. No inflated numbers — only verified implementation and benchmark state.
            </p>
          </div>
          <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
            DETERMINISTIC ASSERTIONS · TELEMETRY · FAILURE ANALYSIS
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {systemFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelectedSystem(item)}
              className={
                selectedSystem === item
                  ? "rounded-lg border border-cyan-300/40 bg-cyan-300/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200"
                  : "rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 transition hover:border-white/25 hover:text-white"
              }
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 hidden overflow-hidden rounded-2xl border border-white/10 sm:block">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[1fr_1.25fr_0.85fr_1.3fr_1.3fr] border-b border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              <span>system</span>
              <span>evaluation</span>
              <span>state</span>
              <span>method</span>
              <span>metric / evidence</span>
            </div>
            {visibleRows.map((row) => (
              <div
                key={row.system + row.eval}
                className="grid grid-cols-[1fr_1.25fr_0.85fr_1.3fr_1.3fr] border-b border-white/10 bg-[#08080a] px-5 py-4 last:border-0"
              >
                <span className="font-mono text-[11px] text-zinc-200">{row.system}</span>
                <span className="text-xs text-zinc-400">{row.eval}</span>
                <span
                  className={
                    "font-mono text-[10px] " +
                    (row.value === "VERIFIED"
                      ? "text-emerald-300"
                      : row.value === "INSTRUMENTED"
                        ? "text-cyan-300"
                        : "text-amber-300")
                  }
                >
                  {row.value}
                </span>
                <span className="text-xs text-zinc-400">{row.method}</span>
                <span className="text-xs text-zinc-500">{row.next}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:hidden">
          {visibleRows.map((row) => (
            <article key={row.system + row.eval} className="bg-[#08080a] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">{row.system}</div>
                  <h3 className="mt-1 text-sm font-medium text-zinc-200">{row.eval}</h3>
                </div>
                <span className="shrink-0 font-mono text-[9px] text-cyan-300">{row.value}</span>
              </div>
              <div className="mt-4 grid gap-3 border-t border-white/10 pt-3">
                <div>
                  <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">method</div>
                  <div className="mt-1 text-xs leading-5 text-zinc-400">{row.method}</div>
                </div>
                <div>
                  <div className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">evidence</div>
                  <div className="mt-1 text-xs leading-5 text-zinc-400">{row.next}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
