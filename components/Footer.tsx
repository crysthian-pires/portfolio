export default function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-8 font-mono text-xs text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="text-accent" aria-hidden="true">
            $
          </span>{" "}
          exit 0
        </p>
        <p>
          <span className="text-accent" aria-hidden="true">
            ~/
          </span>
          crysthian · {new Date().getFullYear()} — Crysthian Pires
        </p>
      </div>
    </footer>
  );
}
