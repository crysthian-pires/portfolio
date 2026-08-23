import Reveal from "./Reveal";
import TerminalWindow, { Prompt } from "./TerminalWindow";

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-24 pt-28 pb-16 sm:pt-36">
      <div className="mx-auto w-full max-w-3xl">
        <Reveal>
          <TerminalWindow title="crysthianpires — zsh">
            <Prompt>whoami</Prompt>
            <h1 className="mt-3 text-2xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl">
              Crysthian Pires
            </h1>
            <p className="mt-2 text-sm text-accent sm:text-base">
              Analista de Desenvolvimento de Software
            </p>

            <div className="mt-6 space-y-1.5 text-sm text-muted-foreground">
              <Prompt>cat stack.txt</Prompt>
              <p className="pl-4">
                Java · Spring Boot · Python · Flask · PostgreSQL · Docker
              </p>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              <span className="text-accent">$</span>{" "}
              <span className="terminal-cursor" />
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-md border border-accent/60 bg-accent/10 px-4 py-2 text-sm text-accent transition-colors hover:bg-accent/20"
              >
                ./ver-projetos
              </a>
              <a
                href="#contato"
                className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/60 hover:text-accent"
              >
                ./contato
              </a>
            </div>
          </TerminalWindow>
        </Reveal>
      </div>
    </section>
  );
}
