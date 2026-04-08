export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-3 font-serif text-lg font-semibold">
          Erasmus AI Society × Claude Hackathon
        </p>
        <p className="mb-8 text-sm text-muted">
          April 9, 2026 · Erasmus University Rotterdam
        </p>
        <p className="text-xs text-muted/60">
          Powered by{" "}
          <a
            href="https://anthropic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition hover:text-foreground"
          >
            Anthropic
          </a>
        </p>
      </div>
    </footer>
  );
}
