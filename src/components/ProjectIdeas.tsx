import {
  ExpenseIcon,
  NotesIcon,
  HabitIcon,
  PortfolioIcon,
  EventIcon,
  EmailIcon,
  CourseIcon,
  DocumentIcon,
} from "./Icons";

const ideas = [
  {
    icon: ExpenseIcon,
    title: "Expense Splitter",
    feature: "Add expenses → see who owes who",
  },
  {
    icon: NotesIcon,
    title: "Meeting Notes",
    feature: "Paste text → get structured summary",
  },
  {
    icon: HabitIcon,
    title: "Habit Tracker",
    feature: "Check off habits → see today's streak",
  },
  {
    icon: PortfolioIcon,
    title: "Portfolio Site",
    feature: "Project cards with your work",
  },
  {
    icon: EventIcon,
    title: "Event RSVP",
    feature: "Create event → share RSVP link",
  },
  {
    icon: EmailIcon,
    title: "Email Drafter",
    feature: "Describe situation → get 3 draft options",
  },
  {
    icon: CourseIcon,
    title: "Course Reviews",
    feature: "Submit and browse course reviews",
  },
  {
    icon: DocumentIcon,
    title: "Document Q&A",
    feature: "Upload PDF → ask questions about it",
  },
];

export default function ProjectIdeas() {
  return (
    <section id="ideas" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-3 font-serif text-3xl font-semibold">Project Ideas</h2>
      <p className="mb-12 text-muted">
        Pick one, build the core feature only. Or bring your own idea — just keep
        it to one feature.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ideas.map((idea) => (
          <div
            key={idea.title}
            className="rounded-2xl border border-border bg-card p-6 transition hover:border-muted/50 hover:bg-card-hover"
          >
            <idea.icon className="mb-4 text-accent" />
            <h3 className="mb-1.5 font-semibold">{idea.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{idea.feature}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-accent/20 bg-accent/[0.03] p-5 text-center text-sm text-muted">
        <strong className="text-foreground">Scope check:</strong> If you can&apos;t explain
        your project in one sentence, it&apos;s too big.
      </div>
    </section>
  );
}
