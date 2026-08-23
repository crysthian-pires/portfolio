import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function TerminalWindow({
  title = "bash",
  className,
  children,
}: {
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-card shadow-terminal",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="size-3 rounded-full bg-dot-red" />
        <span className="size-3 rounded-full bg-dot-yellow" />
        <span className="size-3 rounded-full bg-dot-green" />
        <span className="ml-2 text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </div>
  );
}

export function Prompt({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm text-muted-foreground">
      <span className="text-accent">$</span> {children}
    </p>
  );
}
