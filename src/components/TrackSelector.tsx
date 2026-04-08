"use client";

import { useState } from "react";

const tracks = [
  {
    id: "a",
    color: "green",
    label: "Track A",
    title: "Cursor",
    subtitle: "Visual Editor",
    badge: "Recommended for most",
    description:
      "A visual code editor — file tree on the left, code in the middle, AI chat on the right. You describe what you want, the AI writes it.",
    forWho: "Never used a terminal? Start here.",
  },
  {
    id: "b",
    color: "yellow",
    label: "Track B",
    title: "Claude Code",
    subtitle: "Terminal",
    badge: "For the curious",
    description:
      "An AI that lives in your terminal. No sidebar, no buttons — you type what you want and it writes code, creates files, runs commands.",
    forWho: "Comfortable with a terminal? This is more powerful.",
  },
  {
    id: "c",
    color: "red",
    label: "Track C",
    title: "Both",
    subtitle: "Power User",
    badge: "Maximum control",
    description:
      "Cursor for browsing files + Claude Code for building and deploying. Run Claude Code inside Cursor's terminal.",
    forWho: "Want the best of both worlds.",
  },
] as const;

const colorMap = {
  green: {
    border: "border-green/60",
    bg: "bg-green/[0.06]",
    text: "text-green",
    dot: "bg-green",
  },
  yellow: {
    border: "border-yellow/60",
    bg: "bg-yellow/[0.06]",
    text: "text-yellow",
    dot: "bg-yellow",
  },
  red: {
    border: "border-red/60",
    bg: "bg-red/[0.06]",
    text: "text-red",
    dot: "bg-red",
  },
} as const;

export default function TrackSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="tracks" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-3 font-serif text-3xl font-semibold">Pick Your Path</h2>
      <p className="mb-2 text-muted">
        All three tracks use the same AI, build the same kinds of projects, and are
        equally valid. Credits are free.
      </p>
      <p className="mb-12 text-sm text-accent">
        Not sure? Start with Track A. You can always switch.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {tracks.map((track) => {
          const c = colorMap[track.color];
          const active = selected === track.id;
          return (
            <button
              key={track.id}
              onClick={() => setSelected(track.id)}
              className={`group cursor-pointer rounded-2xl border p-7 text-left transition-all ${
                active
                  ? `${c.border} ${c.bg}`
                  : "border-border bg-card hover:border-muted/50"
              }`}
            >
              <div className="mb-4 flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} />
                <span className={`text-xs tracking-wider uppercase ${c.text}`}>
                  {track.label}
                </span>
              </div>
              <h3 className="font-serif text-xl font-semibold">{track.title}</h3>
              <p className="mb-4 text-sm text-muted">{track.subtitle}</p>
              <span
                className={`mb-5 inline-block rounded-full px-3 py-1 text-xs font-medium ${c.bg} ${c.text}`}
              >
                {track.badge}
              </span>
              <p className="mb-4 text-sm leading-relaxed text-muted">{track.description}</p>
              <p className="text-sm font-medium">{track.forWho}</p>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="mt-8 text-center">
          <a
            href={`#setup-${selected}`}
            className="inline-block rounded-full bg-warm-white px-7 py-3 text-sm font-medium text-background transition hover:bg-foreground"
          >
            Set up {tracks.find((t) => t.id === selected)?.title} →
          </a>
        </div>
      )}
    </section>
  );
}
