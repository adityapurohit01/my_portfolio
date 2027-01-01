"use client";

import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { ContactMascotStage } from "@/components/three/ThreeStages";
import type { ContactChannel } from "@/components/three/ContactMascotScene";

export default function Contact() {
  const [channel, setChannel] = useState<ContactChannel>("idle");

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-28 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/[0.06] via-[#08090d] to-amber-400/[0.04] p-7 sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-300/10 blur-3xl" aria-hidden="true" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-cyan-300">/let&apos;s-build</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Building something technically difficult?
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              I&apos;m open to AI engineering roles, research collaborations, founding engineer teams, and hard multi-agent or multimodal systems problems.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:adityapurohit839@gmail.com"
                onMouseEnter={() => setChannel("email")}
                onMouseLeave={() => setChannel("idle")}
                onFocus={() => setChannel("email")}
                onBlur={() => setChannel("idle")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-200"
              >
                <Mail size={16} /> Email
              </a>
              <a
                href="https://www.linkedin.com/in/aditya-purohit-04a3a3233/"
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setChannel("linkedin")}
                onMouseLeave={() => setChannel("idle")}
                onFocus={() => setChannel("linkedin")}
                onBlur={() => setChannel("idle")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-black/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-200"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href="https://github.com/adityapurohit01"
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setChannel("github")}
                onMouseLeave={() => setChannel("idle")}
                onFocus={() => setChannel("github")}
                onBlur={() => setChannel("idle")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-black/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-300/40 hover:text-amber-200"
              >
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>

          <ContactMascotStage channel={channel} />
        </div>
      </div>
    </section>
  );
}
