"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do I need to know how to code?",
    a: "No. The AI writes the code. You describe what you want.",
  },
  {
    q: "Which track should I choose?",
    a: "Never used a terminal → Track A (Cursor). Curious about dev tools → Track B (Claude Code). Want both → Track C.",
  },
  {
    q: "What if I break something?",
    a: "git checkout . undoes everything since your last commit.",
  },
  {
    q: "What can I build in 3 hours?",
    a: "One working feature you can demo in 30 seconds. Keep it focused.",
  },
  {
    q: "What if the AI gives me an error?",
    a: "Start a new conversation with a clearer prompt.",
  },
  {
    q: "How do I deploy?",
    a: 'Tell the AI "deploy this to Vercel." Takes 5 minutes.',
  },
  {
    q: "Do I need to worry about API costs?",
    a: "No. Credits are provided by Anthropic. Focus on building.",
  },
  {
    q: "What happens after the hackathon?",
    a: "Your project is yours. Code on GitHub, deployment stays live on Vercel free tier.",
  },
  {
    q: "Should I set up before the event?",
    a: "Yes. Redeem your credits and install your tools before Thursday. It saves you 30+ minutes.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-2 text-3xl font-bold">FAQ</h2>
      <p className="mb-10 text-muted">Quick answers to common questions.</p>

      <div className="space-y-2">
        {faqs.map((faq, i) => (
          <button
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-muted"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-semibold">{faq.q}</span>
              <span className="shrink-0 text-muted">
                {open === i ? "−" : "+"}
              </span>
            </div>
            {open === i && (
              <p className="mt-3 text-sm text-muted">{faq.a}</p>
            )}
          </button>
        ))}
      </div>

      {/* Troubleshooting */}
      <div className="mt-12">
        <h3 className="mb-6 text-xl font-bold">Troubleshooting</h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-card">
                <th className="p-4 text-left font-semibold">Problem</th>
                <th className="p-4 text-left font-semibold">Fix</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  '"command not found: node"',
                  "Install from nodejs.org",
                ],
                [
                  '"command not found: git"',
                  "macOS: xcode-select --install. Windows: git-scm.com",
                ],
                [
                  '"command not found: claude"',
                  "Close + reopen terminal. Re-run install command.",
                ],
                ["Cursor won't open", "Re-download from cursor.com"],
                [
                  "App not showing at localhost:3000",
                  "Is npm run dev running? Check terminal for errors.",
                ],
                ['"I broke everything"', "git checkout ."],
                [
                  "API key not working",
                  "Double-check you pasted it correctly. No extra spaces.",
                ],
              ].map(([problem, fix], i) => (
                <tr
                  key={i}
                  className="border-b border-border last:border-0"
                >
                  <td className="p-4 font-mono text-xs text-red">{problem}</td>
                  <td className="p-4 text-muted">{fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
