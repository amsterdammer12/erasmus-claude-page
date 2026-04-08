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
    border: "border-green",
    bg: "bg-green/10",
    text: "text-green",
    dot: "bg-green",
  },
  yellow: {
    border: "border-yellow",
    bg: "bg-yellow/10",
    text: "text-yellow",
    dot: "bg-yellow",
  },
  red: {
    border: "border-red",
    bg: "bg-red/10",
    text: "text-red",
    dot: "bg-red",
  },
} as const;

export default function TrackSelector() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="tracks" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-2 text-3xl font-bold">Pick Your Path</h2>
      <p className="mb-2 text-muted">
        All three tracks use the same AI, build the same kinds of projects, and are
        equally valid. Your API credits are free.
      </p>
      <p className="mb-10 text-sm text-accent">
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
              className={`group cursor-pointer rounded-xl border-2 p-6 text-left transition-all ${
                active
                  ? `${c.border} ${c.bg}`
                  : "border-border bg-card hover:border-muted"
              }`}
            >
              <div className="mb-3 flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${c.dot}`} />
                <span className={`font-mono text-xs uppercase ${c.text}`}>
                  {track.label}
                </span>
              </div>
              <h3 className="text-xl font-bold">{track.title}</h3>
              <p className="mb-3 text-sm text-muted">{track.subtitle}</p>
              <span
                className={`mb-4 inline-block rounded-full px-3 py-1 text-xs font-medium ${c.bg} ${c.text}`}
              >
                {track.badge}
              </span>
              <p className="mb-3 text-sm text-muted">{track.description}</p>
              <p className="text-sm font-medium">{track.forWho}</p>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="mt-6 text-center">
          <a
            href="#setup"
            className="inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-black transition-colors hover:bg-accent/90"
          >
            Set up {tracks.find((t) => t.id === selected)?.title} →
          </a>
        </div>
      )}
    </section>
  );
}
