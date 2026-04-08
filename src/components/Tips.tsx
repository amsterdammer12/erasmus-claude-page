const tips = [
  {
    tip: "Start fresh conversations between features",
    why: "Long conversations make the AI lose focus",
  },
  {
    tip: "Be specific",
    why: '"Blue submit button below the form" beats "add a button"',
  },
  {
    tip: "Build one thing at a time",
    why: "Don't ask for the whole app at once",
  },
  {
    tip: "Commit after each working piece",
    why: "git checkout . undoes mistakes if you committed before",
  },
  {
    tip: "Don't paste full files",
    why: "The AI reads your project files directly",
  },
  {
    tip: "If it breaks, start fresh",
    why: "New conversation + clearer prompt usually fixes it",
  },
];

export default function Tips() {
  return (
    <section id="tips" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-3 font-serif text-3xl font-semibold">Tips for Better Results</h2>
      <p className="mb-12 text-muted">
        Credits are free — these tips are about getting better output, not saving money.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {tips.map((t) => (
          <div
            key={t.tip}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <h3 className="mb-2 font-semibold">{t.tip}</h3>
            <p className="text-sm leading-relaxed text-muted">{t.why}</p>
          </div>
        ))}
      </div>

      {/* Git safety net */}
      <div className="mt-16">
        <h3 className="mb-6 font-serif text-xl font-semibold">Git — Your Safety Net</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-green/20 bg-card p-6">
            <div className="mb-3 flex items-center gap-2">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-green">
                <path d="M8 1v14M1 8l7 7 7-7" />
              </svg>
              <h4 className="font-semibold text-green">Save your work</h4>
            </div>
            <p className="mb-2 text-sm text-muted">In Claude Code:</p>
            <p className="font-mono text-sm italic text-muted">
              &quot;Commit with message &apos;Added homepage&apos;&quot;
            </p>
            <p className="mt-4 mb-2 text-sm text-muted">In Cursor terminal:</p>
            <div className="rounded-lg border border-border bg-surface p-3">
              <code className="text-sm">
                git add . && git commit -m &quot;Added homepage&quot;
              </code>
            </div>
          </div>
          <div className="rounded-2xl border border-red/20 bg-card p-6">
            <div className="mb-3 flex items-center gap-2">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-red">
                <path d="M4 4l8 8M4 12L12 4" />
              </svg>
              <h4 className="font-semibold text-red">If something breaks</h4>
            </div>
            <div className="space-y-2">
              <div className="rounded-lg border border-border bg-surface p-3">
                <code className="text-sm">git checkout .</code>
                <span className="ml-3 text-xs text-muted">Undo since last commit</span>
              </div>
              <div className="rounded-lg border border-border bg-surface p-3">
                <code className="text-sm">git reset --hard HEAD</code>
                <span className="ml-3 text-xs text-muted">Nuclear undo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
