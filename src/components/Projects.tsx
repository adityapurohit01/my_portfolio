"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Github } from "lucide-react";
import { labProjects, projects as projectData } from "@/data/portfolio";

const filters = ["All", "Live Apps", "Agents", "Video AI", "RAG & Multimodal", "Automation", "Prediction"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [showLab, setShowLab] = useState(true);

  const filtered = projectData.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Live Apps") return Boolean(project.liveUrl);
    return project.category === filter;
  });

  const handleSpotlight = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-cyan-300">/selected-work</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Systems, not demos.</h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
            Inspect live deployed products, multi-agent architectures, evaluation state, failure modes, and source code.
          </p>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          {projectData.filter((p) => p.liveUrl).length} verified live deployments · {projectData.length} flagship case studies
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={
              filter === item
                ? "rounded-lg border border-cyan-300/40 bg-cyan-300/[0.1] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-cyan-200"
                : "rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400 transition hover:border-white/25 hover:text-white"
            }
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-2">
        {filtered.map((project, index) => (
          <article
            key={project.slug}
            onMouseMove={handleSpotlight}
            className={
              "spotlight-card group relative overflow-hidden bg-[#08080a] p-6 transition hover:bg-[#0a0b0f] " +
              (index === 0 && filter === "All" ? "lg:col-span-2" : "")
            }
          >
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 translate-x-1/3 bg-cyan-300/[0.025] blur-3xl transition group-hover:bg-cyan-300/[0.05]"
              aria-hidden="true"
            />

            <div className="relative flex h-full flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/90">{project.eyebrow}</span>
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                      Live
                    </span>
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{project.status}</span>
                </div>
              </div>

              <div className="mt-4 flex items-start justify-between gap-5">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-zinc-400">{project.oneLiner}</p>
                </div>
                <div className="hidden rounded-lg border border-white/10 bg-black/40 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-zinc-500 sm:block">
                  sys.{String(index + 1).padStart(2, "0")}
                </div>
              </div>

              <div className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
                {project.highlights.slice(0, 3).map((highlight, highlightIndex) => (
                  <div key={highlight} className="bg-[#08080a] p-4 text-xs leading-6 text-zinc-400">
                    <span className="mr-2 font-mono text-[9px] text-zinc-600">0{highlightIndex + 1}</span>
                    {highlight}
                  </div>
                ))}
                <div className="bg-cyan-300/[0.03] p-4 text-xs leading-6 text-zinc-400">
                  <span className="mr-2 font-mono text-[9px] text-cyan-300">04 · LIMIT</span>
                  <span className="text-zinc-200">{project.failureModes[0].failure}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded border border-white/10 bg-black/30 px-2 py-1 font-mono text-[9px] text-zinc-400">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="relative mt-auto flex flex-wrap gap-2 pt-7">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-cyan-200"
                >
                  Inspect system <ArrowUpRight size={14} />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-2 text-xs font-medium text-emerald-200 transition hover:bg-emerald-400/20"
                  >
                    Live app <ExternalLink size={13} />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs text-zinc-300 transition hover:border-cyan-300/30 hover:text-white"
                >
                  <Github size={14} /> source
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Engineering Lab & Additional Shipped Systems */}
      <div className="mt-10 rounded-2xl border border-white/10 bg-[#08080a] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">/engineering-lab</p>
            <h3 className="mt-1 text-xl font-semibold text-white">Additional Shipped Repositories</h3>
          </div>
          <button
            type="button"
            onClick={() => setShowLab((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition hover:border-cyan-300/30 hover:text-white"
            aria-expanded={showLab}
          >
            {showLab ? "Collapse archive" : `Expand (${labProjects.length})`}
            {showLab ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {showLab && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {labProjects.map((item) => (
              <article
                key={item.title}
                onMouseMove={handleSpotlight}
                className="spotlight-card flex flex-col justify-between rounded-xl border border-white/10 bg-black/40 p-5 transition hover:border-cyan-300/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300">{item.eyebrow}</span>
                    <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[9px] text-zinc-400">
                      {item.metric}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-lg font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-xs leading-6 text-zinc-400">{item.oneLiner}</p>
                </div>

                <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span key={t} className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300 transition hover:text-cyan-300"
                  >
                    <Github size={13} /> View source <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
