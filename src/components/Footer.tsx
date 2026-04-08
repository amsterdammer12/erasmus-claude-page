export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-2 font-mono text-sm font-bold text-accent">
          Erasmus AI Society × Claude Hackathon
        </p>
        <p className="mb-6 text-sm text-muted">
          April 9, 2026 · Erasmus University Rotterdam
        </p>
        <p className="text-xs text-muted">
          Powered by{" "}
          <a
            href="https://anthropic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline transition-colors hover:text-accent"
          >
            Anthropic
          </a>
        </p>
      </div>
    </footer>
  );
}
