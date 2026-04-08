"use client";

import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copy}
      className="absolute top-3 right-3 rounded bg-border px-2 py-1 font-mono text-xs text-muted transition-colors hover:text-foreground"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="relative my-3 rounded-lg border border-border bg-[#0d0d0d] p-4">
      {lang && (
        <span className="absolute top-3 left-3 font-mono text-[10px] uppercase text-muted">
          {lang}
        </span>
      )}
      <CopyButton text={code} />
      <pre className="mt-4 overflow-x-auto font-mono text-sm text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 font-mono text-xs font-bold text-accent">
          {n}
        </span>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <div className="ml-10 text-sm text-muted">{children}</div>
    </div>
  );
}

const tabs = [
  {
    id: "a",
    label: "Track A: Cursor",
    color: "text-green",
    content: (
      <>
        <Step n={1} title="Download Cursor">
          <p>
            Go to{" "}
            <a
              href="https://cursor.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green underline"
            >
              cursor.com
            </a>
            , download for your OS, and install it.
          </p>
        </Step>
        <Step n={2} title="Create a free Cursor account">
          <p>Sign in when Cursor opens. No credit card needed.</p>
        </Step>
        <Step n={3} title="Install Git">
          <p className="mb-1">
            <strong className="text-foreground">macOS:</strong> Open Cursor terminal (View → Terminal),
            type <code>git --version</code>. Install if prompted.
          </p>
          <p>
            <strong className="text-foreground">Windows:</strong> Download from{" "}
            <a
              href="https://git-scm.com/downloads/win"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green underline"
            >
              git-scm.com
            </a>
            . Install with defaults. Restart Cursor.
          </p>
        </Step>
        <Step n={4} title="Connect your Anthropic API key">
          <ol className="list-inside list-decimal space-y-1">
            <li>Cursor Settings (gear icon) → Models → Anthropic API Key</li>
            <li>Paste the key you received</li>
            <li>Select &quot;Claude Sonnet 4.6&quot; as your model</li>
          </ol>
        </Step>
        <Step n={5} title="Install Node.js">
          <p>
            Download from{" "}
            <a
              href="https://nodejs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green underline"
            >
              nodejs.org
            </a>{" "}
            → LTS (v20+) → install.
          </p>
          <CodeBlock code="node --version" lang="terminal" />
        </Step>
        <div className="mt-8 rounded-lg border border-border bg-card p-4">
          <h4 className="mb-3 font-semibold">Cheat Sheet</h4>
          <CodeBlock
            code={`Cmd/Ctrl + L          Talk to AI
Cmd/Ctrl + I          Inline edit with AI
Cmd/Ctrl + \`          Toggle terminal
Tab                    Accept AI suggestion
Esc                    Cancel`}
          />
        </div>
      </>
    ),
  },
  {
    id: "b",
    label: "Track B: Claude Code",
    color: "text-yellow",
    content: (
      <>
        <Step n={1} title="Open your terminal">
          <p className="mb-1">
            <strong className="text-foreground">macOS:</strong> Cmd + Space → &quot;Terminal&quot; → Enter
          </p>
          <p>
            <strong className="text-foreground">Windows:</strong> Win + X → PowerShell (must show{" "}
            <code>PS</code> at start)
          </p>
        </Step>
        <Step n={2} title="Install Claude Code">
          <p className="mb-1">macOS / Linux:</p>
          <CodeBlock code="curl -fsSL https://claude.ai/install.sh | bash" lang="bash" />
          <p className="mb-1 mt-3">Windows PowerShell:</p>
          <CodeBlock code="irm https://claude.ai/install.ps1 | iex" lang="powershell" />
          <p className="mt-2 text-xs">Close and reopen terminal after installing.</p>
        </Step>
        <Step n={3} title="Install Git">
          <p className="mb-1">
            <strong className="text-foreground">macOS:</strong> <code>git --version</code> → Install if prompted
          </p>
          <p>
            <strong className="text-foreground">Windows:</strong>{" "}
            <a
              href="https://git-scm.com/downloads/win"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow underline"
            >
              git-scm.com
            </a>{" "}
            → install with defaults
          </p>
        </Step>
        <Step n={4} title="Install Node.js">
          <p>
            <a
              href="https://nodejs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow underline"
            >
              nodejs.org
            </a>{" "}
            → LTS v20+ → install
          </p>
          <CodeBlock code="node --version" lang="terminal" />
        </Step>
        <Step n={5} title="Set your API key">
          <p className="mb-1">macOS / Linux:</p>
          <CodeBlock
            code='export ANTHROPIC_API_KEY="sk-ant-your-key-here"'
            lang="bash"
          />
          <p className="mb-1 mt-3">Windows PowerShell:</p>
          <CodeBlock
            code='$env:ANTHROPIC_API_KEY="sk-ant-your-key-here"'
            lang="powershell"
          />
        </Step>
        <Step n={6} title="Start Claude Code">
          <CodeBlock code="claude" lang="terminal" />
          <p>Log in via browser when prompted.</p>
        </Step>
        <div className="mt-8 rounded-lg border border-border bg-card p-4">
          <h4 className="mb-3 font-semibold">Cheat Sheet</h4>
          <CodeBlock
            code={`claude                  Start AI
/compact                Compress history
/model                  Switch model
/help                   All commands
exit                    Leave

pwd                     Where am I?
ls                      What's here?
cd folder               Go into folder
mkdir name              Create folder`}
          />
        </div>
      </>
    ),
  },
  {
    id: "c",
    label: "Track C: Both",
    color: "text-red",
    content: (
      <>
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="mb-4">
            Complete all setup steps from <strong>Track A</strong> and{" "}
            <strong>Track B</strong>.
          </p>
          <p className="mb-4">
            Then run Claude Code inside Cursor&apos;s terminal:{" "}
            <strong>View → Terminal → type <code>claude</code></strong>
          </p>
          <div className="rounded-lg border border-border bg-[#0d0d0d] p-4">
            <p className="font-mono text-sm text-muted">
              <span className="text-green">Cursor</span> → browse files, review code
              <br />
              <span className="text-yellow">Claude Code</span> → build features,
              run git, deploy
            </p>
          </div>
        </div>
      </>
    ),
  },
] as const;

export default function SetupGuide() {
  const [activeTab, setActiveTab] = useState("a");
  const active = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="setup" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-2 text-3xl font-bold">Setup Guide</h2>
      <p className="mb-8 text-muted">
        Follow the steps for your chosen track. Takes 10–15 minutes.
      </p>

      {/* Tabs */}
      <div className="mb-8 flex gap-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? `bg-card border border-border ${tab.color}`
                : "text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>{active.content}</div>
    </section>
  );
}
