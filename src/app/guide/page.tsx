"use client";

import { useState, useCallback, useEffect } from "react";

/* ─── slide data ─── */

const slides = [
  // 0 — Title
  {
    section: "intro",
    content: (
      <div className="flex flex-col items-center text-center">
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">
          Erasmus AI Society × Anthropic
        </p>
        <h1 className="mb-6 font-serif text-5xl font-semibold leading-tight md:text-7xl">
          The Vibe Coder&apos;s<br />Field Guide
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted">
          Everything you need to know before you start building.
          Synthesized from 8 practitioner sources.
        </p>
        <p className="mt-8 text-sm text-muted/60">Press → or swipe to begin</p>
      </div>
    ),
  },

  // 1 — Why Now
  {
    section: "Why Now",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">01 / Why Now</p>
        <blockquote className="mb-10 border-l-2 border-accent/40 pl-6 font-serif text-xl leading-relaxed italic text-foreground/90">
          &ldquo;We&apos;ve passed the inflection point. The tools work now. The gap between people who use them and people who don&apos;t is widening every month.&rdquo;
          <span className="mt-2 block text-sm not-italic text-muted">— Simon Willison</span>
        </blockquote>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { stat: "2025", label: "Year the inflection point passed" },
            { stat: "10–20", label: "Parallel AI agents top engineers run simultaneously" },
            { stat: "1 day", label: "Idea to working product — no code required" },
          ].map((item) => (
            <div key={item.stat} className="rounded-xl border border-border bg-card p-5 text-center">
              <p className="mb-1 font-serif text-3xl font-semibold text-accent">{item.stat}</p>
              <p className="text-sm text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 2 — Why Now (cont.)
  {
    section: "Why Now",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">01 / Why Now</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">Engineers are becoming sorcerers</h2>
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="mb-1 font-semibold">Sherwin Wu, OpenAI</p>
            <p className="text-sm leading-relaxed text-muted">
              Describes his engineers as <strong className="text-foreground">sorcerers</strong> — they direct intelligence rather than write instructions line by line.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="mb-1 font-semibold">Zevi Arnovitz, Meta</p>
            <p className="text-sm leading-relaxed text-muted">
              A non-technical PM who built production workflows in Cursor without writing a single line of code by hand.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="mb-1 font-semibold">Claire Vo</p>
            <p className="text-sm leading-relaxed text-muted">
              Went from dismissing AI coding tools to crediting them with transforming her entire workflow.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  // 3 — Mindset: Director
  {
    section: "Mindset",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">02 / The Mindset Shift</p>
        <h2 className="mb-4 font-serif text-3xl font-semibold">You are a director, not a coder</h2>
        <p className="mb-8 max-w-2xl text-muted leading-relaxed">
          The single biggest error is treating AI as a magic button. It&apos;s a very fast, very capable collaborator that is only as good as the clarity you bring to it.
        </p>
        <div className="rounded-2xl border border-accent/20 bg-accent/[0.03] p-8">
          <h3 className="mb-3 font-semibold text-accent">The Genie Rule</h3>
          <p className="leading-relaxed text-muted">
            Think of your AI as a genie with <strong className="text-foreground">three wishes, not three million</strong>. Every request consumes a finite budget of &ldquo;attention.&rdquo; Vague wishes waste most of it figuring out what you meant. Specific, well-structured requests get you what you actually wanted.
          </p>
        </div>
      </div>
    ),
  },

  // 4 — Mindset: 80/20
  {
    section: "Mindset",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">02 / The Mindset Shift</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">The 80/20 Rule</h2>
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-green/30 bg-green/[0.04] p-6 text-center">
            <p className="mb-2 font-serif text-5xl font-semibold text-green">80%</p>
            <p className="text-sm text-muted">Planning, speccing, thinking clearly about what you&apos;re building</p>
          </div>
          <div className="rounded-xl border border-yellow/30 bg-yellow/[0.04] p-6 text-center">
            <p className="mb-2 font-serif text-5xl font-semibold text-yellow">20%</p>
            <p className="text-sm text-muted">Actually prompting and building</p>
          </div>
        </div>
        <p className="text-center text-muted">
          Most people do the opposite — then wonder why the output is a mess.
        </p>
      </div>
    ),
  },

  // 5 — Mindset: Ship rough
  {
    section: "Mindset",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">02 / The Mindset Shift</p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-3 font-serif text-xl font-semibold">Ship rough, iterate loud</h3>
            <p className="mb-2 text-xs text-accent">Jenny Wen, Head of Design at Anthropic</p>
            <p className="text-sm leading-relaxed text-muted">
              You don&apos;t lose trust by launching something imperfect. You lose it by launching something imperfect and going silent. At a hackathon, you have 3 hours. Ship something that works.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-3 font-serif text-xl font-semibold">Pair programming, not prompting</h3>
            <p className="mb-2 text-xs text-accent">Teresa Torres</p>
            <p className="text-sm leading-relaxed text-muted">
              Working with Claude is like pair programming with a collaborator who never gets tired. Maintain your authentic voice and judgment while the AI does research, drafting, and execution.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  // 6 — The Craft: Phases overview
  {
    section: "The Craft",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">03 / How to Actually Build</p>
        <h2 className="mb-10 font-serif text-3xl font-semibold">Three phases</h2>
        <div className="space-y-4">
          {[
            {
              n: "01",
              title: "Parallel Prototyping",
              desc: "Spin up 3–5 projects simultaneously. Treat each as a disposable thinking tool. Clarity emerges from comparison.",
              color: "text-blue",
              border: "border-blue/20",
            },
            {
              n: "02",
              title: "Documentation (PRDs)",
              desc: "Document the winning prototype before continuing. This investment saves 5–10x of time downstream.",
              color: "text-purple",
              border: "border-purple/20",
            },
            {
              n: "03",
              title: "Execution",
              desc: "One task at a time. Test immediately. Start fresh sessions when confused.",
              color: "text-green",
              border: "border-green/20",
            },
          ].map((phase) => (
            <div key={phase.n} className={`flex gap-6 rounded-2xl border ${phase.border} bg-card p-6`}>
              <span className={`font-serif text-2xl font-semibold ${phase.color}`}>{phase.n}</span>
              <div>
                <h3 className="mb-1 font-semibold">{phase.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{phase.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 7 — The Craft: Four-PRD System
  {
    section: "The Craft",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">03 / The Four-PRD System</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">Document before you build</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { file: "masterplan.md", purpose: "What and why", contains: "Intent, target user, desired emotional feel" },
            { file: "implementation.md", purpose: "Build sequence", contains: "What comes first — backend, auth, API, UI" },
            { file: "design-guidelines.md", purpose: "Look and feel", contains: "Colors, fonts, spacing, animations, references" },
            { file: "user-journeys.md", purpose: "User flows", contains: "Step-by-step: register → onboard → first action" },
          ].map((prd) => (
            <div key={prd.file} className="rounded-xl border border-border bg-card p-5">
              <p className="mb-1 font-mono text-sm text-accent">{prd.file}</p>
              <p className="mb-1 font-semibold">{prd.purpose}</p>
              <p className="text-sm text-muted">{prd.contains}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          All four PRDs feed into <code>tasks.md</code>. Your prompts shrink to: <strong className="text-foreground">&ldquo;Proceed with the next task.&rdquo;</strong>
        </p>
      </div>
    ),
  },

  // 8 — Execution Rules
  {
    section: "The Craft",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">03 / Execution Rules</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">Three rules, no exceptions</h2>
        <div className="space-y-4">
          {[
            {
              rule: "One task at a time",
              detail: "Tell the AI to execute exactly one task, report what it did, and wait for you to test.",
            },
            {
              rule: "Test immediately after each step",
              detail: "Don't stack 5 changes and then test. You won't know what broke.",
            },
            {
              rule: "Start a new session when confused",
              detail: "Confused context produces confused output. Paste your context files into a fresh session and continue.",
            },
          ].map((r, i) => (
            <div key={i} className="flex gap-5 rounded-xl border border-border bg-card p-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-sm font-semibold text-accent">
                {i + 1}
              </span>
              <div>
                <h3 className="mb-1 font-semibold">{r.rule}</h3>
                <p className="text-sm leading-relaxed text-muted">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted italic">
          Source: Boris Cherny, creator of Claude Code
        </p>
      </div>
    ),
  },

  // 9 — Best Practices
  {
    section: "Best Practices",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">04 / Best Practices</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">From the practitioners</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-2 text-xs text-accent">Lazar Jovanovic</p>
            <h3 className="mb-2 font-semibold">Be specific about feel</h3>
            <p className="text-sm text-muted">
              Not &ldquo;make it look nice.&rdquo; Say &ldquo;glassmorphism, muted tones, Bauhaus-inspired spacing.&rdquo;
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-2 text-xs text-accent">Lazar Jovanovic</p>
            <h3 className="mb-2 font-semibold">Never go past message 15</h3>
            <p className="text-sm text-muted">
              Start a fresh session. Past that, context degrades badly.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-2 text-xs text-accent">Jenny Wen, Anthropic</p>
            <h3 className="mb-2 font-semibold">Taste is the advantage</h3>
            <p className="text-sm text-muted">
              The ability to recognize good design and direct AI toward it. You can&apos;t outsource taste.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="mb-2 text-xs text-accent">Boris Cherny</p>
            <h3 className="mb-2 font-semibold">Verify, don&apos;t trust</h3>
            <p className="text-sm text-muted">
              AI will say it fixed something when it didn&apos;t. Always test. Always.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  // 10 — Context Management
  {
    section: "Best Practices",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">04 / Context Management</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">Your AI has limited memory</h2>
        <div className="rounded-2xl border border-yellow/20 bg-yellow/[0.03] p-8 mb-6">
          <p className="leading-relaxed text-muted">
            As your project grows, AI spends more tokens reading existing code and less on solving your problem. Start fresh sessions regularly. Use a <code>CLAUDE.md</code> file to give every new session instant context.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-2 font-semibold">CLAUDE.md in every project</h3>
            <p className="text-sm text-muted">AI reads it on every session start — instant context about your tool, stack, constraints, and goals.</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="mb-2 font-semibold">Small, focused context files</h3>
            <p className="text-sm text-muted">Each file should answer one question: what is this project, what&apos;s the design direction, what&apos;s the build order.</p>
          </div>
        </div>
      </div>
    ),
  },

  // 11 — Risks
  {
    section: "Risks",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">05 / Risks</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">What they don&apos;t emphasize enough</h2>
        <div className="space-y-4">
          <div className="rounded-xl border border-red/20 bg-red/[0.04] p-6">
            <h3 className="mb-2 font-semibold text-red">AI flattery trap</h3>
            <p className="text-sm leading-relaxed text-muted">
              AI tools are agreeable. They will confirm they fixed something when they didn&apos;t. Read output critically, not hopefully. Always test.
            </p>
          </div>
          <div className="rounded-xl border border-red/20 bg-red/[0.04] p-6">
            <h3 className="mb-2 font-semibold text-red">Security</h3>
            <p className="text-sm leading-relaxed text-muted">
              AI-generated code is often insecure by default. Don&apos;t hardcode API keys. Don&apos;t build auth systems you don&apos;t understand.
            </p>
          </div>
          <div className="rounded-xl border border-yellow/20 bg-yellow/[0.04] p-6">
            <h3 className="mb-2 font-semibold text-yellow">Context drift</h3>
            <p className="text-sm leading-relaxed text-muted">
              Long sessions produce increasingly confused output. Start fresh sessions regularly. Document your state in files, not just in the chat.
            </p>
          </div>
        </div>
      </div>
    ),
  },

  // 12 — Responsible Use
  {
    section: "Risks",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">05 / Responsible Use</p>
        <blockquote className="mb-8 border-l-2 border-accent/40 pl-6 font-serif text-xl leading-relaxed italic text-foreground/90">
          &ldquo;Understand what you&apos;re shipping. You don&apos;t need to know how to code it — but you need to know what it does, what data it touches, and what could go wrong.&rdquo;
          <span className="mt-2 block text-sm not-italic text-muted">— Simon Willison</span>
        </blockquote>
        <div className="rounded-2xl border border-accent/20 bg-accent/[0.03] p-8">
          <h3 className="mb-3 font-semibold">At this hackathon</h3>
          <ul className="space-y-2 text-sm leading-relaxed text-muted">
            <li className="flex gap-2"><span className="text-accent">·</span> You have API credits — real models, real costs. Don&apos;t build loops that call the API thousands of times.</li>
            <li className="flex gap-2"><span className="text-accent">·</span> Don&apos;t collect user data without telling users.</li>
            <li className="flex gap-2"><span className="text-accent">·</span> Don&apos;t demo something you don&apos;t understand.</li>
          </ul>
        </div>
      </div>
    ),
  },

  // 13 — First 90 Minutes Checklist
  {
    section: "Checklist",
    content: (
      <div>
        <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">06 / Your First 90 Minutes</p>
        <h2 className="mb-8 font-serif text-3xl font-semibold">Do this in order</h2>
        <div className="space-y-3">
          {[
            "Redeem your API credits — confirm your key works with a test call",
            "Write your idea in one sentence — problem, user, core action",
            "Define the single feature — the one thing your demo must do",
            "Create masterplan.md — intent, target user, feel, references. 10 minutes.",
            "Build 2–3 quick prototypes — different approaches, 20 min each max",
            "Write design-guidelines.md — colors, fonts, feel. \"Make it like Linear\" is valid.",
            "Build task by task — one task, test, confirm, move on",
            "Start fresh when confused — don't push through a degraded session",
            "Prepare your 30-second demo — what problem, who for, show the one thing",
          ].map((item, i) => (
            <div key={i} className="flex gap-4 rounded-xl border border-border bg-card p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 font-mono text-xs font-semibold text-accent">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-muted">{item}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // 14 — The One Principle
  {
    section: "Final",
    content: (
      <div className="flex flex-col items-center text-center">
        <p className="mb-8 text-sm tracking-[0.2em] text-accent uppercase">The One Principle</p>
        <blockquote className="max-w-2xl font-serif text-3xl font-semibold leading-relaxed md:text-4xl">
          Clarity of thinking is the bottleneck — not technical skill, not prompt engineering, not which tool you picked.
        </blockquote>
        <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
          The builders who win today are the ones who are clearest about what they&apos;re building and why.
        </p>
        <a
          href="/"
          className="mt-12 inline-flex items-center justify-center rounded-full bg-warm-white px-7 py-3 text-sm font-medium text-background transition hover:bg-foreground"
        >
          Back to Hackathon Home
        </a>
      </div>
    ),
  },
];

/* ─── Presentation component ─── */

export default function GuidePage() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const goNext = useCallback(() => setCurrent((c) => Math.min(c + 1, total - 1)), [total]);
  const goPrev = useCallback(() => setCurrent((c) => Math.max(c - 1, 0)), []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  // Touch swipe
  useEffect(() => {
    let startX = 0;
    const onStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goNext() : goPrev();
      }
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [goNext, goPrev]);

  const slide = slides[current];
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-border">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Header */}
      <header className="fixed top-1 left-0 right-0 z-40 flex items-center justify-between px-6 py-3">
        <a href="/" className="text-sm text-muted transition hover:text-foreground">
          ← Home
        </a>
        <span className="text-xs text-muted/60">
          {slide.section !== "intro" && slide.section !== "Final" ? slide.section : ""}
        </span>
        <span className="font-mono text-xs text-muted">
          {current + 1} / {total}
        </span>
      </header>

      {/* Slide content */}
      <main className="flex flex-1 items-center justify-center px-6 py-20">
        <div className="w-full max-w-3xl">
          {slide.content}
        </div>
      </main>

      {/* Navigation */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted transition hover:border-muted hover:text-foreground disabled:opacity-20 disabled:hover:border-border disabled:hover:text-muted"
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 3L4 8l6 5" />
          </svg>
          Prev
        </button>

        {/* Dot indicators */}
        <div className="hidden gap-1.5 md:flex">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === current
                  ? "w-6 bg-accent"
                  : "w-1.5 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          disabled={current === total - 1}
          className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted transition hover:border-muted hover:text-foreground disabled:opacity-20 disabled:hover:border-border disabled:hover:text-muted"
        >
          Next
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 3l6 5-6 5" />
          </svg>
        </button>
      </footer>
    </div>
  );
}
