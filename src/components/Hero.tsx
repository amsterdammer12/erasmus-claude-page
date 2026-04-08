export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 pt-20 text-center">
      {/* Warm glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/8 blur-[150px]" />

      <p className="mb-6 text-sm tracking-[0.2em] text-accent uppercase">
        Erasmus AI Society × Anthropic
      </p>
      <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[1.1] tracking-tight md:text-7xl">
        Claude Hackathon
      </h1>
      <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
        Build something real in 3 hours. AI writes the code — you bring the idea.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
        <span>April 9, 2026</span>
        <span className="text-border">·</span>
        <span>13:00 – 20:00</span>
        <span className="text-border">·</span>
        <span>Erasmus University Rotterdam</span>
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <a
          href="#tracks"
          className="rounded-full bg-warm-white px-7 py-3 text-sm font-medium text-background transition hover:bg-foreground"
        >
          Choose Your Track
        </a>
        <a
          href="#setup"
          className="rounded-full border border-border px-7 py-3 text-sm font-medium text-foreground transition hover:border-muted hover:bg-card"
        >
          Setup Guide
        </a>
        <a
          href="/guide"
          className="rounded-full border border-accent/40 px-7 py-3 text-sm font-medium text-accent transition hover:border-accent hover:bg-accent/[0.06]"
        >
          Vibe Coder&apos;s Guide
        </a>
      </div>
      {/* Scroll hint */}
      <div className="absolute bottom-10 text-muted/50">
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-bounce">
          <path d="M10 3v14M3 10l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
