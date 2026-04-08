export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 pt-20 text-center">
      {/* Glow effect */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <p className="mb-4 font-mono text-sm tracking-widest text-accent uppercase">
        Erasmus AI Society × Anthropic
      </p>
      <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
        Claude Hackathon
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
        Build something real in 3 hours. AI writes the code — you bring the idea.
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 font-mono text-sm text-muted">
        <span>April 9, 2026</span>
        <span className="text-border">|</span>
        <span>13:00 – 20:00</span>
        <span className="text-border">|</span>
        <span>Erasmus University Rotterdam</span>
      </div>
      <div className="mt-10 flex gap-4">
        <a
          href="#tracks"
          className="rounded-lg bg-accent px-6 py-3 font-semibold text-black transition-colors hover:bg-accent/90"
        >
          Choose Your Track
        </a>
        <a
          href="#setup"
          className="rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-muted"
        >
          Setup Guide
        </a>
      </div>
      {/* Scroll hint */}
      <div className="absolute bottom-8 animate-bounce text-muted">
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
