import { capabilityGroups } from "@/data/portfolio";
import { PipelineWalkerStage } from "@/components/three/ThreeStages";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div className="space-y-6">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-cyan-300">/how-i-build</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              I engineer the boundary around the model.
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              LLM output is a probabilistic component inside a deterministic software system. I separate model calls from state transitions, tool execution, persistence, and verification so side effects stay observable and recoverable.
            </p>
          </div>

          {/* Interactive 3D Cartoon Architecture Simulator */}
          <PipelineWalkerStage />
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-[#08080a] p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">design invariant</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">
              Long-running systems need explicit state, bounded context, recoverable failures, provenance, telemetry, and evaluation. The core engineering question is always: <span className="text-zinc-200">what happens when the model is wrong, slow, or acting on stale context?</span>
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid sm:grid-cols-2">
            {capabilityGroups.map((group) => (
              <div key={group.title} className="min-h-0 bg-[#08080a] p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-200">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/10 bg-white/[0.02] px-2 py-1.5 font-mono text-[9px] text-zinc-400 transition hover:border-cyan-300/30 hover:text-cyan-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
