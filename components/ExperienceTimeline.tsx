"use client";

import { experience } from "@/data/experience";
import SkillBadges from "./SkillBadges";
import { useLanguage } from "@/context/LanguageContext";

export default function ExperienceTimeline() {
  const { language, t } = useLanguage();
  const categories = Array.from(new Set(experience.map((e) => e.categoryKey)));

  return (
    <section id="experiencia" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-12 text-center text-2xl font-bold">
        {t.experience.title}
      </h2>

      <div className="relative border-l-2 border-border pl-8">
        {categories.map((categoryKey) => {
          const categoryLabel = experience.find(
            (e) => e.categoryKey === categoryKey,
          )?.categoryLabel[language];

          return (
            <div key={categoryKey} className="mb-12">
              <div className="mb-6 -ml-10 flex items-center gap-3">
                <div className="h-4 w-4 rotate-45 bg-marker" />
                <h3 className="font-semibold text-foreground-strong">
                  {categoryLabel}
                </h3>
              </div>

              <div className="space-y-8">
                {experience
                  .filter((item) => item.categoryKey === categoryKey)
                  .map((item) => (
                    <div
                      key={item.company.pt}
                      className="relative -ml-[42px] flex gap-4"
                    >
                      <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-marker" />
                      <div className="flex-1">
                        <p className="font-medium">{item.company[language]}</p>
                        {item.role && (
                          <p className="text-sm text-foreground-muted">
                            {item.role[language]}
                          </p>
                        )}
                        <p className="text-xs text-foreground-muted">
                          {item.startYear}
                          {item.startMonth ? `/${item.startMonth}` : ""} —{" "}
                          {item.endYear ? item.endYear : t.experience.current}
                        </p>

                        {item.skills && (
                          <div className="mt-2">
                            <SkillBadges skills={item.skills} />
                          </div>
                        )}

                        {item.clients && (
                          <div className="mt-4 space-y-3 border-l border-border pl-4">
                            {item.clients.map((client) => (
                              <div key={client.name.pt}>
                                <p className="text-sm font-medium text-foreground-strong">
                                  {client.name[language]}
                                </p>
                                <div className="mt-1">
                                  <SkillBadges skills={client.skills} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
