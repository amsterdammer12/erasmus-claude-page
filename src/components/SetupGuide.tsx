"use client";

import { useState, useEffect } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select text for manual copy
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={copy}
      className="absolute top-3 right-3 rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted transition hover:text-foreground"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="relative my-3 rounded-xl border border-border bg-surface p-4">
      {lang && (
        <span className="absolute top-3 left-3 font-mono text-[10px] tracking-wider uppercase text-muted/60">
          {lang}
        </span>
      )}
      <CopyButton text={code} />
      <pre className="mt-5 overflow-x-auto font-mono text-sm leading-relaxed text-foreground">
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
    <div className="mb-8">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 font-mono text-xs font-semibold text-accent">
          {n}
        </span>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <div className="ml-10 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

const tabs = [
  {
    id: "a",
    label: "Cursor",
    dot: "bg-green",
    color: "text-green",
    content: (
      <>
        <Step n={1} title="Download Cursor">
          <p>
            Go to{" "}
            <a href="https://cursor.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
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
            <strong className="text-foreground">macOS:</strong> Open Cursor terminal (View → Terminal), type <code>git --version</code>. Install if prompted.
          </p>
          <p>
            <strong className="text-foreground">Windows:</strong> Download from{" "}
            <a href="https://git-scm.com/downloads/win" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
              git-scm.com
            </a>
            . Install with defaults. Restart Cursor.
          </p>
        </Step>
        <Step n={4} title="Connect your Anthropic API key">
          <ol className="list-inside list-decimal space-y-1.5">
            <li>Cursor Settings (gear icon) → Models → Anthropic API Key</li>
            <li>Paste the key you received from the credits redemption</li>
            <li>Select &quot;Claude Sonnet 4.6&quot; as your model</li>
          </ol>
          <p className="mt-3 text-xs text-red">
            Never share your API key or paste it in chat / commit it to GitHub.
          </p>
        </Step>
        <Step n={5} title="Install Node.js">
          <p>
            Download from{" "}
            <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
              nodejs.org
            </a>
            {" "}→ LTS (v20+) → install.
          </p>
          <CodeBlock code="node --version" lang="terminal" />
        </Step>
        <div className="mt-10 rounded-xl border border-border bg-card p-6">
          <h4 className="mb-4 font-semibold">Keyboard Shortcuts</h4>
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
    label: "Claude Code",
    dot: "bg-yellow",
    color: "text-yellow",
    content: (
      <>
        <Step n={1} title="Open your terminal">
          <p className="mb-1">
            <strong className="text-foreground">macOS:</strong> Cmd + Space → &quot;Terminal&quot; → Enter
          </p>
          <p>
            <strong className="text-foreground">Windows:</strong> Win + X → PowerShell (must show <code>PS</code> at start)
          </p>
        </Step>
        <Step n={2} title="Install Claude Code">
          <p className="mb-1">macOS / Linux:</p>
          <CodeBlock code="curl -fsSL https://claude.ai/install.sh | bash" lang="bash" />
          <p className="mb-1 mt-4">Windows PowerShell:</p>
          <CodeBlock code="irm https://claude.ai/install.ps1 | iex" lang="powershell" />
          <p className="mt-3 text-xs text-muted/70">Close and reopen terminal after installing.</p>
        </Step>
        <Step n={3} title="Install Git">
          <p className="mb-1">
            <strong className="text-foreground">macOS:</strong> <code>git --version</code> → Install if prompted
          </p>
          <p>
            <strong className="text-foreground">Windows:</strong>{" "}
            <a href="https://git-scm.com/downloads/win" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
              git-scm.com
            </a>
            {" "}→ install with defaults
          </p>
        </Step>
        <Step n={4} title="Install Node.js">
          <p>
            <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
              nodejs.org
            </a>
            {" "}→ LTS v20+ → install
          </p>
          <CodeBlock code="node --version" lang="terminal" />
        </Step>
        <Step n={5} title="Set your API key">
          <p className="mb-2">
            Create a file called <code>.env.local</code> in your project folder and add your key:
          </p>
          <CodeBlock code='ANTHROPIC_API_KEY=sk-ant-your-key-here' lang=".env.local" />
          <p className="mt-4 mb-2">
            Or set it in your terminal session:
          </p>
          <p className="mb-1">macOS / Linux:</p>
          <CodeBlock code='export ANTHROPIC_API_KEY="sk-ant-your-key-here"' lang="bash" />
          <p className="mb-1 mt-4">Windows PowerShell:</p>
          <CodeBlock code='$env:ANTHROPIC_API_KEY="sk-ant-your-key-here"' lang="powershell" />
          <p className="mt-3 text-xs text-red">
            Never share your API key or paste it in chat / commit it to GitHub.
          </p>
        </Step>
        <Step n={6} title="Start Claude Code">
          <CodeBlock code="claude" lang="terminal" />
          <p>Log in via browser when prompted.</p>
        </Step>
        <div className="mt-10 rounded-xl border border-border bg-card p-6">
          <h4 className="mb-4 font-semibold">Claude Code Commands</h4>
          <CodeBlock
            code={`claude                  Start AI
/compact                Compress history
/model                  Switch model
/help                   All commands
exit                    Leave`}
          />
        </div>
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <h4 className="mb-4 font-semibold">Terminal Cheat Sheet</h4>
          <CodeBlock
            code={`# Navigation
pwd                     Where am I?
ls                      What's here?
ls -la                  Show all files (including hidden like .env.local)
cd folder               Go into folder
cd ..                   Go up one folder
cd ~                    Go to home directory

# Files & folders
mkdir name              Create folder
touch file.txt          Create empty file
cp file.txt copy.txt    Copy a file
mv old.txt new.txt      Rename / move a file
rm file.txt             Delete a file
cat file.txt            Show file contents

# Show hidden files in Finder (macOS)
# Press Cmd + Shift + .

# Project commands
npm install             Install dependencies
npm run dev             Start dev server
npm run build           Build for production
npx vercel              Deploy to Vercel

# Git basics
git init                Start tracking a project
git add .               Stage all changes
git commit -m "msg"     Save a snapshot
git push                Upload to GitHub
git checkout .          Undo all changes since last commit`}
          />
        </div>
      </>
    ),
  },
  {
    id: "c",
    label: "Both",
    dot: "bg-red",
    color: "text-red",
    content: (
      <>
        <div className="rounded-xl border border-border bg-card p-8">
          <p className="mb-5 leading-relaxed">
            Complete all setup steps from <strong>Track A</strong> and{" "}
            <strong>Track B</strong>.
          </p>
          <p className="mb-6 leading-relaxed">
            Then run Claude Code inside Cursor&apos;s terminal:{" "}
            <strong>View → Terminal → type <code>claude</code></strong>
          </p>
          <div className="rounded-xl border border-border bg-surface p-5">
            <p className="font-mono text-sm leading-loose text-muted">
              <span className="text-green">Cursor</span> → browse files, review code
              <br />
              <span className="text-yellow">Claude Code</span> → build features, run git, deploy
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

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#setup-(a|b|c)$/);
      if (match) {
        setActiveTab(match[1]);
        document.getElementById("setup")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  return (
    <section id="setup" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <h2 className="mb-3 font-serif text-3xl font-semibold">Setup Guide</h2>
      <p className="mb-10 text-muted">
        Follow the steps for your chosen track. Takes 10–15 minutes.
      </p>

      {/* Tabs */}
      <div className="mb-10 flex gap-1 rounded-xl border border-border bg-card p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              activeTab === tab.id
                ? "bg-surface text-foreground shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${tab.dot}`} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>{active.content}</div>
    </section>
  );
}
