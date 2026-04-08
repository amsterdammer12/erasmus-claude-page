const ideas = [
  {
    emoji: "\uD83D\uDCB0",
    title: "Expense Splitter",
    feature: "Add expenses → see who owes who",
  },
  {
    emoji: "\uD83D\uDCDD",
    title: "Meeting Notes",
    feature: "Paste text → get structured summary",
  },
  {
    emoji: "\uD83C\uDFAF",
    title: "Habit Tracker",
    feature: "Check off habits → see today's streak",
  },
  {
    emoji: "\uD83C\uDFA8",
    title: "Portfolio Site",
    feature: "Project cards with your work",
  },
  {
    emoji: "\uD83C\uDF89",
    title: "Event RSVP",
    feature: "Create event → share RSVP link",
  },
  {
    emoji: "\uD83D\uDCE7",
    title: "Email Drafter",
    feature: "Describe situation → get 3 draft options",
  },
  {
    emoji: "\uD83D\uDCDA",
    title: "Course Reviews",
    feature: "Submit and browse course reviews",
  },
  {
    emoji: "\uD83E\uDD16",
    title: "Document Q&A",
    feature: "Upload PDF → ask questions about it",
  },
];

export default function ProjectIdeas() {
  return (
    <section id="ideas" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-2 text-3xl font-bold">Project Ideas</h2>
      <p className="mb-10 text-muted">
        Pick one, build the core feature only. Or bring your own idea — just keep
        it to one feature.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ideas.map((idea) => (
          <div
            key={idea.title}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-muted"
          >
            <span className="mb-3 block text-3xl">{idea.emoji}</span>
            <h3 className="mb-1 font-bold">{idea.title}</h3>
            <p className="text-sm text-muted">{idea.feature}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-accent/30 bg-accent/5 p-4 text-center text-sm text-muted">
        <strong className="text-foreground">Scope check:</strong> If you can&apos;t explain
        your project in one sentence, it&apos;s too big. One feature, polished and
        demo-ready.
      </div>
    </section>
  );
}
