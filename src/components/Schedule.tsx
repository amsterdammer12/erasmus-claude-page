const schedule = [
  { time: "13:00", event: "Doors open, check-in", type: "normal" },
  { time: "13:15", event: "Welcome + quick intros", type: "normal" },
  {
    time: "13:30",
    event: "Setup session — mentors help beginners. If you're ready, grab space and start.",
    type: "normal",
  },
  { time: "14:00", event: "Team matching for solos", type: "normal" },
  { time: "14:30", event: "Hacking begins", type: "highlight" },
  { time: "16:00", event: "Midpoint check-in", type: "normal" },
  {
    time: "17:30",
    event: "Code freeze — stop building, polish your demo",
    type: "warning",
  },
  { time: "18:00", event: "Submissions due", type: "warning" },
  { time: "18:00–19:00", event: "Judging panel reviews", type: "normal" },
  { time: "19:00", event: "Top 5-6 teams present", type: "normal" },
  { time: "19:30", event: "Winners announced", type: "highlight" },
  { time: "19:30–20:00", event: "Networking", type: "normal" },
];

export default function Schedule() {
  return (
    <section id="schedule" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-3 font-serif text-3xl font-semibold">Schedule</h2>
      <p className="mb-4 text-sm text-muted">Thursday, April 9, 2026</p>
      <p className="mb-12 text-muted">
        Building time: 14:30–17:30 (3 hours). Use them wisely.
      </p>

      <div className="overflow-hidden rounded-2xl border border-border">
        {schedule.map((item, i) => (
          <div
            key={i}
            className={`flex items-start gap-5 border-b border-border px-6 py-4 last:border-0 ${
              item.type === "highlight"
                ? "bg-accent/[0.04]"
                : item.type === "warning"
                  ? "bg-yellow/[0.04]"
                  : "bg-card"
            }`}
          >
            <span
              className={`w-28 shrink-0 font-mono text-sm ${
                item.type === "highlight"
                  ? "font-semibold text-accent"
                  : item.type === "warning"
                    ? "font-semibold text-yellow"
                    : "text-muted"
              }`}
            >
              {item.time}
            </span>
            <span
              className={
                item.type !== "normal"
                  ? "font-medium"
                  : "text-muted"
              }
            >
              {item.event}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
