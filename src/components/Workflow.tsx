const steps = [
  {
    n: "01",
    title: "Plan",
    time: "First 15 min",
    prompt:
      '"I want to build [idea]. What\'s the ONE core feature I should build in 3 hours?"',
    color: "text-blue",
    border: "border-blue/20",
  },
  {
    n: "02",
    title: "Build",
    time: "2.5 hours",
    prompt: '"Create the project and build [that one feature]."',
    sub: "Commit after it works. If you have time, add one more small feature.",
    color: "text-purple",
    border: "border-purple/20",
  },
  {
    n: "03",
    title: "Preview",
    time: "Ongoing",
    prompt: "Open localhost:3000 in your browser. Refresh to see changes.",
    color: "text-green",
    border: "border-green/20",
  },
  {
    n: "04",
    title: "Polish",
    time: "Last 30 min",
    prompt:
      '"Make it look professional. Fix mobile layout. Clean up the design."',
    color: "text-yellow",
    border: "border-yellow/20",
  },
  {
    n: "05",
    title: "Deploy",
    time: "5 minutes",
    prompt: '"Deploy this to Vercel."',
    sub: "Live URL in 5 minutes.",
    color: "text-accent",
    border: "border-accent/20",
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-3 font-serif text-3xl font-semibold">The Building Workflow</h2>
      <p className="mb-12 text-muted">Same for all tracks.</p>

      <div className="space-y-4">
        {steps.map((step) => (
          <div
            key={step.n}
            className={`flex gap-6 rounded-2xl border ${step.border} bg-card p-6 transition hover:bg-card-hover`}
          >
            <div className="flex flex-col items-center">
              <span className={`font-serif text-2xl font-semibold ${step.color}`}>
                {step.n}
              </span>
            </div>
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-3">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                  {step.time}
                </span>
              </div>
              <p className="font-mono text-sm leading-relaxed text-muted italic">
                {step.prompt}
              </p>
              {step.sub && (
                <p className="mt-2 text-sm text-muted">{step.sub}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
