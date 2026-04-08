export default function BeforeEvent() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <div className="rounded-2xl border border-accent/20 bg-accent/[0.03] p-10">
        <h2 className="mb-3 font-serif text-2xl font-semibold">Before the Event</h2>
        <p className="mb-8 text-muted">
          Do these four things before Thursday — it saves you 30+ minutes at the venue.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
              1
            </div>
            <h3 className="mb-2 font-semibold">Redeem your API credits</h3>
            <p className="text-sm leading-relaxed text-muted">
              Click the link below to claim your free credits, provided by Anthropic. No cost — credits are on us.
            </p>
            <div className="mt-auto pt-4">
              <a
                href="https://claude.com/offers?offer_code=1fc17585-ce5c-41e0-82b6-bf2dc00f0e6b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition hover:bg-accent-light"
              >
                Redeem Credits
              </a>
            </div>
          </div>
          <div className="flex flex-col rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
              2
            </div>
            <h3 className="mb-2 font-semibold">Create a GitHub account</h3>
            <p className="text-sm leading-relaxed text-muted">
              GitHub stores your code so you never lose it. Sign up for a free account — you&apos;ll use it to save and share your project.
            </p>
            <div className="mt-auto pt-4">
              <a
                href="https://github.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition hover:border-muted hover:bg-card-hover"
              >
                Sign up for GitHub
              </a>
            </div>
          </div>
          <div className="flex flex-col rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
              3
            </div>
            <h3 className="mb-2 font-semibold">Create a Vercel account</h3>
            <p className="text-sm leading-relaxed text-muted">
              Vercel deploys your project to a live URL anyone can visit. Sign up with your GitHub account for the smoothest experience.
            </p>
            <div className="mt-auto pt-4">
              <a
                href="https://vercel.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition hover:border-muted hover:bg-card-hover"
              >
                Sign up for Vercel
              </a>
            </div>
          </div>
          <div className="flex flex-col rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
              4
            </div>
            <h3 className="mb-2 font-semibold">Install your tools</h3>
            <p className="text-sm leading-relaxed text-muted">
              Follow the setup guide for your chosen track below. Arriving with
              everything installed means you start building immediately.
            </p>
            <div className="mt-auto pt-4">
              <a
                href="#setup"
                className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground transition hover:border-muted hover:bg-card-hover"
              >
                Setup Guide
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-sm text-muted">
          Can&apos;t set up beforehand? No worries — mentors will help you during the first
          30 minutes.
        </p>
      </div>
    </section>
  );
}
