export default function BeforeEvent() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="rounded-xl border border-accent/30 bg-accent/5 p-8">
        <h2 className="mb-2 text-2xl font-bold">Before the Event</h2>
        <p className="mb-6 text-muted">
          Do these two things before Thursday — it saves you 30+ minutes at the venue.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-mono font-bold text-accent">
              1
            </div>
            <h3 className="mb-2 font-semibold">Redeem your API credits</h3>
            <p className="text-sm text-muted">
              Click the link you received from the organizers. This gives you free
              access to Claude&apos;s AI, provided by Anthropic. No cost — credits are on us.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-mono font-bold text-accent">
              2
            </div>
            <h3 className="mb-2 font-semibold">Install your tools</h3>
            <p className="text-sm text-muted">
              Follow the setup guide for your chosen track below. Arriving with
              everything installed means you start building immediately.
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">
          Can&apos;t set up beforehand? No worries — mentors will help you during the first
          30 minutes of the event.
        </p>
      </div>
    </section>
  );
}
