import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  command,
  title,
  children,
}: {
  id: string;
  command: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-border/70 py-16 sm:py-20"
    >
      <Reveal>
        <p className="text-sm text-muted-foreground">
          <span className="text-accent">$</span> {command}
        </p>
        <h2 className="mt-2 text-lg font-medium tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
