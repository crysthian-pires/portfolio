"use client";

import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/data/experience";
import { useLanguage } from "@/context/LanguageContext";
import type { ExperienceItem, Client } from "@/types";

function formatPeriod(item: ExperienceItem, language: "pt" | "en") {
  const pad = (n?: number) => (n ? `${String(n).padStart(2, "0")}/` : "");
  const start = `${pad(item.startMonth)}${item.startYear}`;
  const end =
    item.endYear === null
      ? language === "pt"
        ? "atual"
        : "present"
      : `${pad(item.endMonth)}${item.endYear}`;
  return `${start} — ${end}`;
}

function SkillTags({ skills }: { skills: string[] }) {
  if (skills.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm leading-6 text-muted-foreground">
      {skills.map((skill) => (
        <li key={skill} className="flex gap-2">
          <span className="text-accent" aria-hidden="true">
            ▸
          </span>
          <span>{skill}</span>
        </li>
      ))}
    </ul>
  );
}

type Row =
  | { kind: "parent"; key: string; item: ExperienceItem }
  | { kind: "client"; key: string; client: Client };

export default function ExperienceTimeline() {
  const { t, language } = useLanguage();
  const categories = Array.from(new Set(experience.map((e) => e.categoryKey)));

  return (
    <Section
      id="experiencia"
      command="cat experience.txt"
      title={t.experience.title}
    >
      <Reveal delay={80}>
        <div className="space-y-12">
          {categories.map((categoryKey) => {
            const categoryLabel = experience.find(
              (e) => e.categoryKey === categoryKey,
            )?.categoryLabel[language];
            const items = experience.filter(
              (e) => e.categoryKey === categoryKey,
            );

            // achata item pai + clients numa lista única de "linhas" na mesma coluna
            const rows: Row[] = items.flatMap((item) => [
              { kind: "parent", key: item.company.pt, item },
              ...(item.clients ?? []).map((client) => ({
                kind: "client" as const,
                key: `${item.company.pt}-${client.name.pt}`,
                client,
              })),
            ]);

            return (
              <div key={categoryKey}>
                <p className="mb-4 font-mono text-xs tracking-wide text-accent">
                  {categoryLabel}/
                </p>

                <ol className="relative space-y-8 border-l border-border pl-6">
                  {rows.map((row) => (
                    <li key={row.key} className="relative">
                      <span
                        className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border border-accent bg-background shadow-glow-soft"
                        aria-hidden="true"
                      />

                      {row.kind === "parent" ? (
                        <>
                          <p className="font-mono text-xs text-accent">
                            {formatPeriod(row.item, language)}
                          </p>
                          <h3 className="mt-1 font-mono text-sm font-semibold text-foreground">
                            {row.item.role[language]}
                          </h3>
                          <p className="font-mono text-xs text-muted-foreground">
                            @{row.item.company[language]}
                          </p>
                          {!row.item.clients && (
                            <SkillTags skills={row.item.skills ?? []} />
                          )}
                        </>
                      ) : (
                        <>
                          <p className="font-mono text-sm font-semibold text-foreground">
                            {row.client.name[language]}
                          </p>
                          <SkillTags skills={row.client.skills} />
                        </>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
