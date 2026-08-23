import Section from "./Section";

const groups = [
  {
    label: "backend",
    items: ["Java", "Python"],
  },
  {
    label: "frontend",
    items: ["React", "Angular"],
  },
  {
    label: "dados & infra",
    items: ["MySQL", "MongoDB"],
  },
];

export default function Stack() {
  return (
    <Section id="stack" title="stack" command=" ls -1 skills/">
      <div className="grid gap-5 sm:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.label}
            className="h-full rounded-lg border border-border bg-card p-5 transition-colors hover:border-accent/50"
          >
            <p className="text-xs tracking-wide text-accent">{group.label}/</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground-muted">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="mr-2 text-accent/70" aria-hidden="true">
                    ▸
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
