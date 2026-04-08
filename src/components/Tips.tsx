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
    <section id="tips" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-2 text-3xl font-bold">Tips for Better AI Results</h2>
      <p className="mb-10 text-muted">
        These aren&apos;t about saving money (credits are free). These are about getting
        better output.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {tips.map((t) => (
          <div
            key={t.tip}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h3 className="mb-1 font-semibold">{t.tip}</h3>
            <p className="text-sm text-muted">{t.why}</p>
          </div>
        ))}
      </div>

      {/* Git safety net */}
      <div className="mt-12">
        <h3 className="mb-4 text-xl font-bold">Git — Your Safety Net</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-5">
            <h4 className="mb-2 font-semibold text-green">Save your work</h4>
            <p className="mb-2 text-sm text-muted">In Claude Code:</p>
            <p className="font-mono text-sm italic text-muted">
              &quot;Commit with message &apos;Added homepage&apos;&quot;
            </p>
            <p className="mt-3 mb-2 text-sm text-muted">In Cursor terminal:</p>
            <div className="rounded-lg bg-[#0d0d0d] p-3">
              <code className="text-sm">
                git add . && git commit -m &quot;Added homepage&quot;
              </code>
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <h4 className="mb-2 font-semibold text-red">If something breaks</h4>
            <div className="space-y-2">
              <div className="rounded-lg bg-[#0d0d0d] p-3">
                <code className="text-sm">git checkout .</code>
                <span className="ml-3 text-xs text-muted">
                  Undo since last commit
                </span>
              </div>
              <div className="rounded-lg bg-[#0d0d0d] p-3">
                <code className="text-sm">git reset --hard HEAD</code>
                <span className="ml-3 text-xs text-muted">
                  Nuclear undo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
