export type ProjectCategory =
  | "Agents"
  | "Video AI"
  | "Automation"
  | "RAG & Multimodal"
  | "Prediction";

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  category: ProjectCategory;
  oneLiner: string;
  description: string;
  primitive: string;
  status: string;
  liveUrl?: string;
  tech: string[];
  github: string;
  highlights: string[];
  architecture: string[];
  evals: { metric: string; value: string; note: string }[];
  decisions: { problem: string; decision: string }[];
  failureModes: { failure: string; handling: string }[];
  iterations: { attempt: string; issue: string; change: string; evidence: string }[];
  evidenceMetrics: { label: string; value: string }[];
  trace: { title: string; payload: string };
  next: string[];
};

export type LabProject = {
  title: string;
  eyebrow: string;
  oneLiner: string;
  tech: string[];
  github: string;
  metric: string;
};

export const projects: Project[] = [
  {
    slug: "clipu",
    title: "Clipu",
    eyebrow: "Multi-tenant AI video studio",
    category: "Video AI",
    status: "Live SaaS",
    liveUrl: "https://clipu.amplify.app",
    oneLiner:
      "Turns long YouTube videos & podcasts into ready-to-post 9:16 Shorts & Reels with face tracking, EN/HI/Hinglish karaoke captions, dual thumbnails, and Creator Export Kits.",
    description:
      "Clipu is a production multi-tenant SaaS built around a 7-stage clip-first AI pipeline. It pairs chunked ASR and RMS acoustic energy curves with DeepSeek highlight clamping, SCRFD + ByteTrack 5-template camera routing, single-pass FFmpeg libass HarfBuzz rendering (including Devanagari Hindi & Hinglish), atomic credit reservations, private Cloudflare R2 presigned media, and Dodo Payments billing.",
    primitive:
      "A deterministic 7-stage media & LLM orchestration pipeline with atomic credit accounting and fail-closed production invariants.",
    tech: ["Python", "FastAPI", "Next.js", "FFmpeg / libass", "SCRFD + ByteTrack", "Supabase", "Cloudflare R2"],
    github: "https://github.com/adityapurohit01/clipu",
    evidenceMetrics: [
      { label: "pipeline stages", value: "7" },
      { label: "framing templates", value: "5" },
      { label: "caption scripts", value: "EN / HI / Hinglish" },
      { label: "loudness target", value: "-14 LUFS" },
    ],
    highlights: [
      "Anti-TOCTOU atomic credit reservation (1 Credit = 1 Source Minute) with idempotent auto-refunds on failed or zero-clip runs and startup orphan recovery.",
      "Multi-template 9:16 layout routing (TRACK, SPLIT, SCREENCAST, GAMING, WIDE_BLUR) driven by SCRFD/YuNet face tracking, ByteTrack IDs, and 5-rule camera smoothing.",
      "Single-pass FFmpeg filter_complex rendering with HarfBuzz-shaped Devanagari & Latin karaoke captions, two-pass -14 LUFS mastering, and pre-caption 3:4 safe-zone thumbnails.",
      "Fail-closed production config gate: blocks startup if dev auth bypass or mock billing flags remain enabled under APP_ENV=production.",
    ],
    architecture: [
      "Pre-flight credit lock",
      "Chunked ASR + RMS energy",
      "Highlight boundary clamp",
      "SCRFD + ByteTrack router",
      "5-rule camera smoother",
      "FFmpeg libass + -14 LUFS",
      "R2 presigned ZIP kit",
    ],
    evals: [
      { metric: "Production deployment", value: "LIVE · HTTP 200", note: "Hosted live on Amplify with private Cloudflare R2 storage and Supabase Auth." },
      { metric: "Render ceiling guard", value: "ENFORCED (179.5s)", note: "Contiguous highlight segments strictly clamped below platform ceiling to prevent loops." },
      { metric: "Audio normalization", value: "-14 LUFS · 48kHz", note: "Two-pass loudness normalization and +faststart MP4 muxing for mobile playback." },
      { metric: "Billing consistency", value: "ATOMIC + IDEMPOTENT", note: "Credits lock before worker dispatch and auto-refund on pipeline failure." },
    ],
    decisions: [
      { problem: "Multi-pass video encodes compound quality loss and worker latency.", decision: "Consolidate cropping, framing, libass karaoke captions, watermark badge, and audio mastering into a single FFmpeg filter_complex pass." },
      { problem: "Devanagari Hindi & Hinglish captions break under naive ASS renderers.", decision: "Bundle NotoSansDevanagari-Bold with HarfBuzz shaping and language-aware word alignment." },
      { problem: "Long jobs risk orphaned credit locks on worker restarts.", decision: "Implement startup orphan sweeps and idempotent credit refund hooks tied to job state." },
    ],
    failureModes: [
      { failure: "Whisper/ASR word timestamps can drift on rapid code-switched Hinglish speech.", handling: "Align ASR tokens against acoustic RMS energy peaks and snap cut points to ±5s shot boundaries." },
      { failure: "Camera jumps between speakers can create jarring vertical crops.", handling: "Apply 5-rule camera smoothing with deadband hysteresis and shot-boundary resets." },
      { failure: "Unbounded public R2 URLs expose user media across tenants.", handling: "Keep R2 bucket strictly private and serve 1-hour HMAC/presigned URLs per authenticated tenant." },
    ],
    iterations: [
      { attempt: "01", issue: "Subprocess captions and separate audio passes doubled render wall-clock time.", change: "Unified video + ASS subtitles + LUFS audio into single-pass FFmpeg.", evidence: "Stage 7 renderer executes a single deterministic filter_complex graph." },
      { attempt: "02", issue: "Rapid speaker switches caused vertical jitter.", change: "Added ByteTrack ID persistence and 5-rule camera smoother.", evidence: "Smoother & layout_router isolate shot transitions cleanly." },
      { attempt: "03", issue: "Concurrent uploads risked double-spending free trial credits.", change: "Moved reservation into atomic server-side pre-flight lock.", evidence: "POST /api/jobs/estimate + atomic reservation enforced before dispatch." },
    ],
    trace: {
      title: "Representative 7-stage render manifest · shape only",
      payload: '{\n  "job_id": "job_94f2",\n  "template": "SPLIT",\n  "clamp_sec": 179.5,\n  "captions": "hinglish_harfbuzz",\n  "loudness": "-14 LUFS",\n  "kit": ["clip.mp4", "thumb_text.jpg", "thumb_clean.jpg", "post_copy.txt"]\n}',
    },
    next: [
      "Expand automated regression suite across multi-speaker podcast fixtures.",
      "Publish P50/P95 per-minute render cost & GPU/CPU throughput benchmarks.",
      "Add scheduled direct publishing queue integration alongside Creator Export Kits.",
    ],
  },
  {
    slug: "ai-builder",
    title: "AI Builder",
    eyebrow: "Autonomous developer tooling",
    category: "Agents",
    status: "Flagship",
    primitive: "A reusable stateful agent runtime for software tasks: planner + tools + sandbox + verifier + recovery loop.",
    evidenceMetrics: [
      { label: "deterministic test cases", value: "34/34" },
      { label: "workflow phases", value: "5" },
      { label: "core tool classes", value: "4" },
      { label: "recovery boundary", value: "Verify -> Retry" },
    ],
    iterations: [
      { attempt: "01", issue: "Single-shot generation hides failures and has no recovery boundary.", change: "Introduced explicit planning, coding, verification, and iteration states.", evidence: "State machine is implemented in the repository architecture." },
      { attempt: "02", issue: "Long tasks accumulate irrelevant execution context.", change: "Added context summarization around the agent workflow.", evidence: "Context management is represented as a dedicated component." },
      { attempt: "03", issue: "Code output is not trustworthy until it executes.", change: "Made build / test verification part of the agent loop.", evidence: "Verifier and failure feedback are first-class workflow stages." },
    ],
    oneLiner: "A stateful coding agent that plans, edits, executes, verifies, and recovers from software-engineering tasks.",
    description: "I built an autonomous coding workflow around explicit agent state, tool routing, sandboxed execution, approval gates, context summarization, and iterative build verification. The goal is to make code-generation workflows behave like an engineering system instead of a single LLM call.",
    tech: ["Python", "FastAPI", "React", "LLMs", "State machines", "Sandboxing"],
    github: "https://github.com/adityapurohit01/AI-builder-lovable-clone",
    highlights: [
      "Deterministic state boundaries separate planning, approval, execution, and verification so every transition remains inspectable and recoverable.",
      "Tool execution is isolated behind explicit interfaces for repository mapping, file mutation, reads, and terminal execution, keeping side effects observable independently of model output.",
      "Failure context becomes state, not chat history: build/test evidence is captured, summarized, and carried into the next iteration instead of replaying the entire conversation.",
      "Designed around recoverable failures rather than assuming the first generated patch is correct.",
    ],
    architecture: ["Request boundary", "Planning state", "Approval gate", "Tool execution", "Observed side effects", "Verification", "Failure state", "Context-pruned retry"],
    evals: [
      { metric: "Unit & state tests", value: "34/34 PASSING", note: "Deterministic test suite covering state transitions, tool routing, and safety checks." },
      { metric: "Build / test verification", value: "IMPLEMENTED", note: "Generated code is executed and failures are fed back into the iteration loop." },
      { metric: "Pass@1 task suite", value: "Harness Pending", note: "Reproducible multi-repo task harness scoped; empirical pass@1 awaits isolated runner." },
      { metric: "Latency & token telemetry", value: "Instrumented", note: "End-to-end wall-clock and provider usage hooks wired into runtime boundary." },
    ],
    decisions: [
      { problem: "Free-form agent loops make execution difficult to inspect and control.", decision: "Use explicit states and transitions so planning, approval, coding, and verification remain observable." },
      { problem: "Generated code can fail even when the model response looks plausible.", decision: "Treat execution and build verification as part of the agent loop instead of the end of the workflow." },
      { problem: "Long coding tasks exceed useful context windows.", decision: "Summarize and carry forward only task-relevant execution context." },
    ],
    failureModes: [
      { failure: "Long recursive repair sequences can preserve stale assumptions from earlier iterations, causing the planner to optimize against obsolete constraints.", handling: "Current mitigation is context summarization; next hardening step is state-aware pruning of obsolete tool output and repository context before each retry." },
      { failure: "Execution isolation is not equivalent to a hardened container boundary: process lifecycle, resource consumption, and network behavior remain architectural constraints.", handling: "Treat stronger process, network, and resource isolation as a prerequisite for production-grade execution." },
      { failure: "Generated patches can satisfy a local build while violating cross-file or behavioral requirements.", handling: "Keep build/test verification inside the loop and preserve concrete failure evidence across iterations." },
    ],
    trace: {
      title: "Representative execution trace · not a production log",
      payload: '{\n  "state": "VERIFYING",\n  "tool": "terminal",\n  "input": "npm test",\n  "result": { "status": "failed", "errors": 1 },\n  "next": "ITERATING",\n  "action": "preserve_failure_context_and_patch"\n}',
    },
    next: ["Publish a reproducible benchmark suite for coding tasks.", "Add stronger process, network, and resource isolation.", "Measure success rate, recovery rate, latency, and cost per completed task."],
  },
  {
    slug: "info-edge-sarthi",
    title: "Info Edge Sarthi",
    eyebrow: "VC multi-agent copilot",
    category: "Agents",
    status: "Live Spec UI",
    liveUrl: "https://agentic-startup-lead-for-ventures.vercel.app",
    oneLiner:
      "8-agent LangGraph VC intelligence architecture transforming founder calls, emails, decks, and WhatsApp notes into grounded investment state.",
    description:
      "Engineered for venture workflows at Info Edge Ventures, Sarthi is a 14-section interactive system architecture & orchestration blueprint spanning 8 specialized agents—Conversation Structuring, Founder Intelligence, Temporal Tracking, Insight Extraction, Hybrid RAG, CRM Sync, Workflow, and Verification—with strict human-in-the-loop approval gates.",
    primitive:
      "A multi-agent venture intelligence graph separating raw unstructured founder signals from verified CRM memory and investment theses.",
    tech: ["LangGraph", "Multi-Agent Systems", "Hybrid RAG", "Mermaid.js", "CRM Sync", "HITL Gates"],
    github: "https://github.com/adityapurohit01/Agentic_startup-lead_for_ventures",
    evidenceMetrics: [
      { label: "specialized agents", value: "8" },
      { label: "spec sections", value: "14" },
      { label: "orchestration", value: "LangGraph" },
      { label: "deployment", value: "Vercel Live" },
    ],
    highlights: [
      "Decomposes investor workflows across 8 bounded agents rather than a single monolithic copilot prompt.",
      "Separates raw ingestion (calls, emails, pitch decks, WhatsApp) from temporal state tracking and CRM write boundaries.",
      "Enforces human-in-the-loop (HITL) verification before external communications or CRM state mutations.",
      "Includes live interactive Mermaid orchestration & architecture diagrams deployed on Vercel.",
    ],
    architecture: [
      "Multimodal ingestion",
      "Conversation structuring",
      "Founder intelligence",
      "Temporal tracker",
      "Hybrid RAG memory",
      "Verification agent",
      "HITL approval",
      "CRM sync",
    ],
    evals: [
      { metric: "Live system blueprint", value: "LIVE · HTTP 200", note: "Interactive 14-section specification UI deployed on Vercel." },
      { metric: "Agent boundary count", value: "8 SPECIALISTS", note: "Distinct responsibilities with explicit verification and CRM-sync isolation." },
      { metric: "Write-safety model", value: "HITL GATED", note: "No autonomous CRM mutation or outbound alerting without investor sign-off." },
      { metric: "Production latency target", value: "SPECIFIED", note: "Tiered latency vs accuracy routing defined per ingestion vs interactive query path." },
    ],
    decisions: [
      { problem: "VC deal notes decay rapidly across WhatsApp, email threads, and call transcripts.", decision: "Introduce a dedicated Temporal Tracking agent to version founder traction metrics over time." },
      { problem: "Autonomous CRM writes risk corrupting deal-pipeline source of truth.", decision: "Isolate CRM mutations behind a Verification agent + explicit HITL approval step." },
      { problem: "Flat vector search mixes metrics across unrelated funding rounds.", decision: "Pair hybrid RAG retrieval with company/round metadata scoping." },
    ],
    failureModes: [
      { failure: "Conflicting revenue or ARR figures across deck vs founder call.", handling: "Preserve source timestamps & citations so the Verification agent flags discrepancies to the partner." },
      { failure: "Stale web crawl intelligence triggers false FLC alerts.", handling: "Cross-check temporal freshness and canonical entity matching before dispatching notifications." },
    ],
    iterations: [
      { attempt: "01", issue: "Single summarization prompt dropped longitudinal founder updates.", change: "Split Temporal Tracking and Founder Intelligence into dedicated nodes.", evidence: "8-agent LangGraph topology documented in live spec." },
      { attempt: "02", issue: "Deal teams needed clear cost/latency trade-offs before production rollout.", change: "Added explicit latency vs accuracy budgets across ingestion and query paths.", evidence: "Section 2 & 6 of live Vercel specification." },
    ],
    trace: {
      title: "Representative LangGraph VC state payload · shape only",
      payload: '{\n  "deal_id": "startup_408",\n  "agents_run": ["structuring", "temporal", "verify"],\n  "conflicts_detected": 1,\n  "crm_write_pending": true,\n  "requires_hitl_approval": true\n}',
    },
    next: [
      "Attach automated eval benchmarks on anonymized founder call & deck transcripts.",
      "Benchmark hybrid RAG precision across multi-round deal histories.",
    ],
  },
  {
    slug: "intelliform",
    title: "IntelliForm",
    eyebrow: "Browser automation infrastructure",
    category: "Automation",
    status: "Flagship",
    primitive: "A semantic DOM-understanding and verification layer that can sit underneath browser agents.",
    evidenceMetrics: [
      { label: "pipeline layers", value: "9" },
      { label: "field types", value: "18+" },
      { label: "framework strategies", value: "4" },
      { label: "verification retries", value: "3" },
    ],
    iterations: [
      { attempt: "01", issue: "Naive DOM writes do not reliably update framework-managed state.", change: "Added framework-aware interaction paths.", evidence: "Repository includes framework-specific interaction handling." },
      { attempt: "02", issue: "A browser event can succeed while application state remains unchanged.", change: "Added post-interaction verification.", evidence: "Verifier is a dedicated pipeline stage." },
      { attempt: "03", issue: "Ambiguous controls create unsafe automation decisions.", change: "Added semantic confidence and sensitive-field blocking.", evidence: "Decision and safety controls are part of the implementation." },
    ],
    oneLiner: "Framework-aware automation that discovers, understands, fills, and verifies complex web forms.",
    description: "Instead of treating a form as a collection of HTML inputs, IntelliForm builds a pipeline around DOM discovery, semantic classification, decision-making, interaction, and verification. It also accounts for modern frontend behaviors such as React/Vue/Angular setters, Shadow DOM, iframes, ARIA semantics, and sensitive-field blocking.",
    tech: ["TypeScript", "Manifest V3", "DOM internals", "React", "Vue", "Angular"],
    github: "https://github.com/adityapurohit01/intelliform",
    highlights: [
      "DOM discovery is separated from semantic interpretation, allowing candidates to be inspected before classification crosses the execution boundary.",
      "Interaction is treated as a state transition rather than a DOM mutation, with framework-aware event paths followed by explicit application-state assertions.",
      "The decision layer fails closed: semantic confidence, sensitivity, interactability, and available user data are evaluated before an interaction can execute.",
      "Sensitive-field protections and verification before treating an interaction as successful.",
    ],
    architecture: ["Live DOM", "Candidate discovery", "Semantic classification", "Decision boundary", "Framework-aware interaction", "Application-state assertion", "Versioned learning evidence"],
    evals: [
      { metric: "Framework coverage", value: "4 ADAPTERS", note: "React / Vue / Angular / vanilla native-setter interaction paths implemented." },
      { metric: "Post-action verification", value: "IMPLEMENTED", note: "Application state is checked after browser interactions rather than trusting the event alone." },
      { metric: "Unseen-form precision", value: "In Calibration", note: "100+ unseen SPA form fixture suite planned for quantitative precision/recall." },
      { metric: "Sensitive-field safety", value: "FAIL-CLOSED", note: "Ambiguous or restricted fields block fill unless explicit confidence threshold holds." },
    ],
    decisions: [
      { problem: "Modern UI frameworks can reject direct DOM value mutation.", decision: "Use framework-aware interaction paths so the application's own event model can observe the change." },
      { problem: "A successful click or fill event does not guarantee the application accepted the value.", decision: "Verify post-interaction state instead of assuming the browser event was sufficient." },
      { problem: "Automation becomes dangerous when semantic confidence is low.", decision: "Use confidence and sensitive-field blocking to make uncertain interactions fail closed." },
    ],
    failureModes: [
      { failure: "Mutation-driven rerenders can invalidate an element reference between classification and interaction, creating a race between observed DOM state and committed application state.", handling: "Revalidate target identity and application state at the interaction boundary instead of trusting a stale DOM reference." },
      { failure: "Custom widgets can expose insufficient semantics even when their visual behavior appears obvious.", handling: "Combine DOM structure, labels, ARIA attributes, confidence, and post-action verification rather than relying on one selector." },
      { failure: "Site-specific learning can become stale after a frontend deployment, creating temporal coupling between stored mappings and the current DOM schema.", handling: "Treat learned mappings as versioned, expirable evidence and validate them against current fixtures before reuse." },
    ],
    trace: {
      title: "Representative interaction trace · not a production log",
      payload: '{\n  "element": "input",\n  "semantic_role": "email",\n  "confidence": 0.94,\n  "interaction": "framework_aware_setter",\n  "verification": { "value_observed": true, "accepted": true }\n}',
    },
    next: ["Create a 100+ form benchmark spanning frameworks and edge cases.", "Track fill precision, successful completion rate, false positives, and latency.", "Add automated browser regression tests with reproducible fixtures."],
  },
  {
    slug: "agentic-dating",
    title: "Agentic Dating",
    eyebrow: "Multi-agent evaluation",
    category: "Agents",
    status: "Flagship",
    primitive: "A model-independent multi-agent evaluation harness with MCP tools and local memory/state.",
    evidenceMetrics: [
      { label: "synthetic evaluation subjects", value: "6" },
      { label: "causality score gap", value: "48 pts" },
      { label: "planted-truth top-3", value: "6/6" },
      { label: "ablation rank changes", value: "16" },
    ],
    iterations: [
      { attempt: "01", issue: "Purely generative judging makes scores difficult to audit.", change: "Moved scoring structure into explicit application logic and evidence.", evidence: "Structured scoring and evidence handling are implemented." },
      { attempt: "02", issue: "Multi-agent experiments can become expensive and nondeterministic.", change: "Added deterministic mock mode, spend limits, and concurrency controls.", evidence: "These controls are part of the repository design." },
      { attempt: "03", issue: "Conversation context grows across long interactions.", change: "Added persistent searchable memory.", evidence: "SQLite / FTS5-backed memory is part of the architecture." },
    ],
    oneLiner: "A multi-agent environment for grounded persona simulation, agent-agent dates, evidence-based reviews, and structured judging.",
    description: "I built a multi-stage system that turns profile evidence into grounded personas, simulates agent-agent interactions, stores memory, and evaluates outcomes with explicit scoring logic. The project is intentionally more like an experimental evaluation environment than a chat demo.",
    tech: ["TypeScript", "MCP", "SQLite/FTS5", "Multi-agent systems", "Zod", "Vitest"],
    github: "https://github.com/adityapurohit01/agentic-dating",
    highlights: [
      "Evidence, persona state, interaction state, and evaluation state remain separate layers so generated persona claims cannot silently become source facts.",
      "Memory is externalized from model context through searchable local state, avoiding full-history replay across long interactions.",
      "Evaluation is separated from generation: transcripts become inspectable evidence for downstream scoring, ablation, and judge analysis.",
      "Explicit scoring and ablation-oriented evaluation rather than a single hidden prompt score.",
    ],
    architecture: ["Source evidence", "Fact layer", "Grounded persona state", "Persistent memory", "Concurrent interaction", "Immutable transcript", "Evaluation state", "Evidence audit"],
    evals: [
      { metric: "Causality test", value: "PASS · Δ48 points", note: "Positive transcript ~62 vs hostile transcript ~14 on the documented synthetic evaluation." },
      { metric: "Planted-truth test", value: "PASS · 6/6 top-3", note: "Compatible synthetic partner landed in the top 3 for all 6 evaluated people." },
      { metric: "Ablation analysis", value: "16 rank changes", note: "Profile-only vs transcript-informed rankings differed in 16 positions across the documented 6-person evaluation." },
      { metric: "Deterministic mock mode", value: "IMPLEMENTED", note: "Enables repeatable system-level tests without consuming model budget." },
    ],
    decisions: [
      { problem: "Purely generative judges can hide where a score came from.", decision: "Keep scoring structure explicit and preserve evidence that supports the decision." },
      { problem: "Multi-agent experiments can become expensive and nondeterministic.", decision: "Add mock mode, concurrency controls, and spending limits to make experiments repeatable." },
      { problem: "Agent context grows rapidly across turns.", decision: "Use persistent memory and searchable local storage rather than keeping everything in one prompt." },
    ],
    failureModes: [
      { failure: "Judge behavior can vary when model identity, prompt version, or context ordering changes even if the transcript is identical.", handling: "Pin judge configuration and pair deterministic scoring structure with human-labelled agreement measurements." },
      { failure: "Persisted memory creates a consistency boundary: stale or contradictory facts can influence downstream agent behavior.", handling: "Preserve provenance and timestamps and introduce explicit conflict resolution before treating memory as authoritative." },
      { failure: "Concurrent agents can produce different memory-write orders, making downstream context sensitive to event completion order.", handling: "Use explicit event ordering and replayable state transitions instead of relying on wall-clock completion order." },
    ],
    trace: {
      title: "MCP-style representative payload · shape only",
      payload: '{\n  "tool": "store_evidence",\n  "arguments": {\n    "source_id": "profile_017",\n    "fact": "prefers hiking",\n    "evidence": "source_excerpt",\n    "confidence": 0.91\n  },\n  "result": { "stored": true, "memory_id": "mem_204" }\n}',
    },
    next: ["Add a larger reproducible evaluation set with human-labelled comparisons.", "Publish privacy and consent constraints for profile-derived attributes.", "Report model-cost, latency, and judge-agreement measurements."],
  },
  {
    slug: "med-le",
    title: "Med-Le",
    eyebrow: "Multimodal AI application",
    category: "RAG & Multimodal",
    status: "Live App",
    liveUrl: "https://proud-wave-072cc7110.1.azurestaticapps.net/login",
    primitive: "A reusable full-stack pattern for multimodal retrieval applications with explicit service and data boundaries.",
    evidenceMetrics: [
      { label: "application layers", value: "5+" },
      { label: "retrieval controls", value: "4+" },
      { label: "modalities", value: "text + image" },
      { label: "deployment", value: "Azure Live" },
    ],
    iterations: [
      { attempt: "01", issue: "Large retrieval contexts increase latency and dilute relevant evidence.", change: "Added chunking, top-k, metadata filtering, and context limits.", evidence: "Retrieval controls are implemented in the application stack." },
      { attempt: "02", issue: "Retrieved text can contain untrusted instructions.", change: "Added prompt-injection defenses around retrieved context.", evidence: "Prompt-injection handling is an explicit application concern." },
      { attempt: "03", issue: "Health-oriented outputs can be over-read as clinical conclusions.", change: "Documented the prototype nature and limits of the system.", evidence: "Medical-grade claims are intentionally avoided on the portfolio." },
    ],
    oneLiner: "A full-stack multimodal assistant combining document retrieval, food-photo analysis, structured services, and an application backend.",
    description: "Med-Le combines a React frontend, FastAPI services, retrieval infrastructure, multimodal model calls, authentication, reporting, and a dietitian-oriented workflow. The interesting part is the application architecture around the model, not simply the model prompt.",
    tech: ["React", "FastAPI", "MongoDB", "RAG", "Multimodal AI", "Azure"],
    github: "https://github.com/adityapurohit01/med-le",
    highlights: [
      "Orchestration, retrieval, model invocation, and persistence are separated into service boundaries so provider-specific behavior does not leak into the UI.",
      "Multimodal observations and retrieved textual evidence converge into structured application state before downstream generation.",
      "Retrieved context is treated as untrusted data, with filtering, context budgets, and prompt-injection controls between the knowledge and instruction boundaries.",
      "Retrieval controls including chunking, metadata filtering, context limits, and prompt-injection protections.",
    ],
    architecture: ["Client boundary", "API boundary", "Application services", "Retrieval boundary", "Versioned knowledge state", "Multimodal inference", "Structured response"],
    evals: [
      { metric: "Live deployment", value: "LIVE · HTTP 200", note: "Hosted on Azure Static Web Apps with full auth & service boundaries." },
      { metric: "Prompt-injection handling", value: "Implemented", note: "Retrieved content is treated as untrusted context with injection guards." },
      { metric: "Retrieval quality", value: "Benchmark Scoped", note: "Chunking, top-k, and metadata filtering active; benchmark set pending." },
      { metric: "Vision meal analysis", value: "Active Pipeline", note: "Structured nutrient extraction from user-uploaded meal imagery." },
    ],
    decisions: [
      { problem: "Large retrieved contexts increase latency and can dilute relevant evidence.", decision: "Control chunk size, overlap, top-k, metadata filtering, and context budgets." },
      { problem: "A model can be influenced by untrusted retrieved text.", decision: "Treat retrieved documents as untrusted context and apply prompt-injection guards." },
    ],
    failureModes: [
      { failure: "Updates can diverge across ingestion, vector indexing, and application metadata, allowing stale retrieval results to survive a source-document change.", handling: "Track source/version identity across derived representations and make index freshness an explicit correctness signal." },
      { failure: "Multimodal uncertainty can compound downstream: an incorrect visual observation can become a high-confidence response after retrieval and generation.", handling: "Carry provenance and uncertainty from the observation boundary into downstream structured state." },
      { failure: "Provider/model changes can alter latency and output structure without changing the application API.", handling: "Record model identity, prompt version, retrieval configuration, and token usage alongside every measured run." },
    ],
    trace: {
      title: "Representative multimodal request · shape only",
      payload: '{\n  "route": "/analyze-meal",\n  "input": { "image": "meal.jpg", "question": "estimate ingredients" },\n  "retrieval": { "top_k": 5, "filtered": true },\n  "model": "multimodal",\n  "response": "structured_result"\n}',
    },
    next: ["Publish task-specific retrieval and answer-quality evaluations.", "Separate clinical claims from product behavior and document the system's limitations.", "Measure latency and model cost across common workflows."],
  },
  {
    slug: "vyrfy",
    title: "Vyrfy",
    eyebrow: "Creative ROI intelligence",
    category: "Prediction",
    status: "Live App",
    liveUrl: "https://vyrfy.vercel.app",
    oneLiner:
      "Pre-publish video ROI prediction system that scores creative hooks, clarity, and conversion signals before brands commit ad spend.",
    description:
      "Most creative teams publish ads first and discover wasted spend later. Vyrfy introduces an analytical decision gate between content creation and media buying—evaluating hook strength, emotional resonance, message clarity, and CTA effectiveness to forecast CTR, engagement, and ROI with a clear Run / Improve / Do-Not-Invest verdict.",
    primitive:
      "A pre-spend creative signal scoring & ROI gating interface converting qualitative video attributes into actionable media-buy decisions.",
    tech: ["Signal Modeling", "ROI Forecasting", "Interactive UI", "HTML5 / CSS3", "Vercel"],
    github: "https://github.com/adityapurohit01/Vyrfy",
    evidenceMetrics: [
      { label: "pipeline stages", value: "5" },
      { label: "signal axes", value: "4" },
      { label: "decision gate", value: "Run / Fix / Skip" },
      { label: "deployment", value: "Vercel Live" },
    ],
    highlights: [
      "Replaces post-spend guesswork with a pre-publish Content → Analysis → Prediction → ROI → Decision gate.",
      "Decomposes video creatives into measurable hook, clarity, emotional resonance, and CTA scores.",
      "Surfaces concrete pre-spend remediation recommendations alongside estimated CTR and conversion bands.",
      "Zero-dependency, sub-second static client interface deployed live on Vercel.",
    ],
    architecture: ["Creative input", "Signal extraction", "Hook & CTA scoring", "CTR / ROI forecast", "Spend-verdict gate"],
    evals: [
      { metric: "Live deployment", value: "LIVE · HTTP 200", note: "Deployed and accessible via Vercel." },
      { metric: "Decision rubric", value: "3-TIER VERDICT", note: "Explicit Run / Improve First / Do Not Invest classification." },
      { metric: "Creative diagnostics", value: "4 DIMENSIONS", note: "Hook strength, emotional resonance, message clarity, CTA effectiveness." },
      { metric: "Historical ad calibration", value: "Concept Stage", note: "Next step connects historical Meta/YouTube ROAS backtest telemetry." },
    ],
    decisions: [
      { problem: "Creators receive vague feedback rather than spend-relevant verdicts.", decision: "Force every analysis into a concrete 3-state capital allocation verdict." },
      { problem: "Heavy client bundles slow down rapid creative triage.", decision: "Ship an instant zero-dependency web application." },
    ],
    failureModes: [
      { failure: "Synthetic creative scores can diverge from real platform auction dynamics.", handling: "Pair predictive heuristics with campaign-specific baseline calibration before scaling ad budgets." },
    ],
    iterations: [
      { attempt: "01", issue: "Generic analytics dashboards lacked a decisive go/no-go action.", change: "Centered UX around explicit ROI verdict & remediation checklist.", evidence: "Live Vercel UI reflects 5-stage decision flow." },
    ],
    trace: {
      title: "Representative creative-signal verdict · shape only",
      payload: '{\n  "creative_id": "ad_hook_v3",\n  "signals": { "hook": 0.88, "clarity": 0.81, "cta": 0.74 },\n  "forecast": { "est_ctr": "2.4%", "est_roi": "2.8x" },\n  "verdict": "RUN_AD"\n}',
    },
    next: ["Connect historical campaign ROAS logs to calibrate prediction confidence intervals."],
  },
  {
    slug: "hierarchical-math-rag",
    title: "Hierarchical Math RAG",
    eyebrow: "Multimodal retrieval",
    category: "RAG & Multimodal",
    status: "Research",
    primitive: "A structure-aware multimodal retrieval layer for documents where hierarchy and asset ownership matter.",
    evidenceMetrics: [
      { label: "hierarchy levels", value: "5+" },
      { label: "asset types", value: "text + figures" },
      { label: "retrieval scope", value: "hierarchical" },
      { label: "graph edges", value: "Ownership" },
    ],
    iterations: [
      { attempt: "01", issue: "Flat chunking can mix nearby mathematical concepts and figures.", change: "Introduced explicit document hierarchy.", evidence: "Chapter / topic / example structure is modeled directly." },
      { attempt: "02", issue: "Figures can leak across neighboring sections.", change: "Added explicit asset/content ownership relationships.", evidence: "Ownership edges are represented in the repository." },
      { attempt: "03", issue: "Silent embedding failures can produce plausible but wrong retrieval.", change: "Flagged embedding failure as an explicit reliability concern.", evidence: "Failure handling is now documented as a hardening requirement." },
    ],
    oneLiner: "Structure-aware retrieval that preserves document hierarchy and keeps figures attached to the content they actually belong to.",
    description: "The system turns mathematical documents into a hierarchy of chapters, topics, examples, content, and figures, then combines retrieval with a knowledge graph and scoped multimodal context. A key design goal is to prevent figure or context leakage across nearby sections.",
    tech: ["Python", "RAG", "Embeddings", "Knowledge graphs", "VLMs", "PDF ingestion"],
    github: "https://github.com/adityapurohit01/Hierarchical-Math-RAG-System",
    highlights: [
      "Hierarchical nodes preserve document scope so retrieval can constrain context before generation rather than relying on similarity alone.",
      "Figure and text assets are represented as explicit nodes with ownership relationships, preventing proximity from becoming a false semantic link.",
      "Retrieval context is assembled from scoped graph relationships, making cross-section leakage an observable failure mode.",
      "Scoped retrieval designed to reduce incorrect cross-section context.",
    ],
    architecture: ["Document ingestion", "Hierarchy extraction", "Owned content nodes", "Owned figure assets", "Knowledge graph", "Scope-constrained retrieval", "Context assembly", "Generation"],
    evals: [
      { metric: "Asset ownership graph", value: "IMPLEMENTED", note: "Explicit chapter/topic/example ownership edges prevent cross-section figure leakage." },
      { metric: "Context leakage tracking", value: "TRACKED", note: "Scoped retrieval isolates theorem figures from adjacent section text." },
      { metric: "Flat vs hierarchical RAG", value: "Benchmark Pending", note: "Controlled retrieval comparison on shared math textbook corpus." },
      { metric: "Embedding health guard", value: "Needs Hardening", note: "Surfacing embedding service errors instead of silent zero-vector fallback." },
    ],
    decisions: [
      { problem: "Flat chunking can retrieve related-looking text from the wrong section.", decision: "Represent document structure explicitly and retrieve within the correct hierarchy." },
      { problem: "Figures often carry essential mathematical context.", decision: "Treat figures as first-class assets with descriptions and explicit ownership links." },
      { problem: "Silent embedding failures can corrupt downstream ranking.", decision: "Failures should be explicit and observable instead of being converted into plausible-looking zero vectors." },
    ],
    failureModes: [
      { failure: "Structure extraction can assign content to the wrong hierarchy node, contaminating every downstream retrieval scoped to that node.", handling: "Keep hierarchy explicit and make node ownership inspectable before indexing derived representations." },
      { failure: "Asset indexing and document updates can drift apart, producing stale figure/content associations even when vector retrieval succeeds.", handling: "Treat derived indexes as versioned artifacts and validate ownership consistency during ingestion." },
      { failure: "Embedding-service failures can silently corrupt ranking if represented as valid vectors.", handling: "Surface embedding failures explicitly and make index health observable rather than substituting plausible-looking zero vectors." },
    ],
    trace: {
      title: "Representative retrieval trace · shape only",
      payload: '{\n  "query": "what theorem uses this figure?",\n  "scope": "chapter_03/topic_02",\n  "retrieval": ["content_88", "figure_21"],\n  "ownership_check": true,\n  "context_items": 2\n}',
    },
    next: ["Benchmark hierarchical retrieval against a strong flat-RAG baseline.", "Measure figure retrieval accuracy separately from text retrieval.", "Add explicit failure reporting and embedding-health instrumentation."],
  },
];

export const labProjects: LabProject[] = [
  {
    title: "Linwood AI Underwrite",
    eyebrow: "CRE Private Equity Engine",
    oneLiner: "Converts raw data room PDFs, Excel rent rolls, and T-12 P&Ls into formula-intact Waterman Pro Formas in under 3 seconds, preserving 100,000+ Excel formulas.",
    tech: ["Python", "FastAPI", "Excel Injection", "Multimodal Parsing"],
    github: "https://github.com/adityapurohit01/linwood-ai-underwrite",
    metric: "<3s · 100k+ formulas",
  },
  {
    title: "Crossword_dubdub",
    eyebrow: "Bayesian Surrogate Engine",
    oneLiner: "Self-improving news crossword generator using Hybrid Bayesian Surrogate + ACE Delta Playbook + 500× Monte Carlo rollouts calibrated to 3 reader personas.",
    tech: ["Python", "Bayesian MAP", "Thompson Sampling", "Monte Carlo"],
    github: "https://github.com/adityapurohit01/Crossword_dubdub",
    metric: "5–6/8 target band",
  },
  {
    title: "GUTBUT Ingestion Pipeline",
    eyebrow: "Trust-Scored Health RAG",
    oneLiner: "Multi-source data ingestion pipeline that scrapes, semantically chunks, and mathematically scores trustworthiness across health blogs, YouTube transcripts, and PubMed.",
    tech: ["Python", "Gemini RAG", "PubMed", "Trust Scoring"],
    github: "https://github.com/adityapurohit01/GUTBUT-health-content-ingestion-pipeline",
    metric: "6-source <60s",
  },
  {
    title: "ReelForge",
    eyebrow: "Autonomous Reels Pipeline",
    oneLiner: "CPU-only marketing video engine using Kokoro-82M TTS, faster-whisper alignment, Remotion layouts, Thompson bandit diversity, and Instagram Graph API publishing.",
    tech: ["Python", "Kokoro-82M", "Remotion", "Instagram API"],
    github: "https://github.com/adityapurohit01/reelforge",
    metric: "4-layer diversity",
  },
  {
    title: "DarGlobal Concierge",
    eyebrow: "Hybrid PropTech RAG",
    oneLiner: "Luxury real estate advisory engine pairing Qdrant Cloud vector search + hard payload constraint filtering with resilient OpenRouter free-tier model fallback routing.",
    tech: ["Python", "Qdrant Cloud", "OpenRouter", "Streamlit"],
    github: "https://github.com/adityapurohit01/DarGlobal",
    metric: "Hybrid vector + filter",
  },
];

export const experience = [
  { period: "2025 — Present", role: "Project Intern", company: "DRDO — Recruitment Assessment Centre · Indian Ministry of Defence", detail: "Worked on AI-driven recruitment automation, including semantic matching and candidate-shortlisting workflows." },
  { period: "May 2026 — July 2026", role: "AI Engineer Intern", company: "Info Edge Ventures", detail: "Engineered AI-powered venture intelligence workflows, including Info Edge Sarthi multi-agent architecture, automated web crawling, and relevant-document discovery for FLC alerting." },
  { period: "2025", role: "Tech Intern", company: "Formskart", detail: "Built an AI-assisted college recommendation system and analytics tooling." },
];

export const awards = [
  ["Smart India Hackathon 2024", "National Winner"],
  ["Smart India Hackathon 2025", "National Winner"],
  ["Agentic AI Hackathon 2025", "Winner"],
  ["Global CyberAI Hackathon 2025", "Global Winner"],
  ["Student Innovation Excellence Award 2025", "Times Now Education Summit"],
  ["Microsoft Innovate", "Top 5 Finalist"],
  ["Smart BU Hackathon", "2× Top 15 Finalist"],
];

export const capabilityGroups = [
  {
    title: "Agents",
    items: [
      "Planning",
      "Tool use",
      "State machines",
      "Memory",
      "Multi-agent orchestration",
      "MCP",
      "LangGraph",
      "LangChain",
      "Context management",
      "Guardrails",
      "Agent evaluation",
      "Recovery loops",
    ],
  },
  {
    title: "Retrieval",
    items: [
      "RAG",
      "Embeddings",
      "Knowledge graphs",
      "Hybrid search",
      "Vector search",
      "Qdrant Cloud",
      "Multimodal retrieval",
      "Reranking",
      "Metadata filtering",
      "Chunking",
      "Grounding",
      "Retrieval evaluation",
    ],
  },
  {
    title: "ML / Media AI",
    items: [
      "PyTorch",
      "Transformers",
      "LoRA / PEFT",
      "VLMs",
      "SCRFD / ByteTrack",
      "FFmpeg / libass",
      "Kokoro TTS",
      "FAISS",
      "Model routing",
      "OpenRouter",
      "Ollama",
      "Bayesian scoring",
    ],
  },
  {
    title: "Production",
    items: [
      "Python",
      "TypeScript",
      "C++",
      "FastAPI",
      "React / Next.js",
      "Three.js / R3F",
      "PostgreSQL / Supabase",
      "MongoDB",
      "SQLite / FTS5",
      "Cloudflare R2",
      "Docker",
      "AWS / Azure / Vercel",
    ],
  },
];
