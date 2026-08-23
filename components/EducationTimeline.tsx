"use client";

import Section from "./Section";
import { education, courses } from "@/data/education";
import { useLanguage } from "@/context/LanguageContext";

export default function EducationTimeline() {
  const { t, language } = useLanguage();

  return (
    <Section id="formacao" command="ls ~/education" title={t.nav.education}>
      <div className="space-y-10">
        <div>
          <h3 className="mb-3 font-mono text-sm font-medium text-accent">
            <span aria-hidden="true">##</span> {t.education.graduated}
          </h3>
          <ul className="space-y-2">
            <li className="flex flex-col gap-1 rounded-md border border-border bg-card px-5 py-4 transition-colors hover:border-accent/60 hover:bg-card sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h4 className="font-mono text-sm font-medium text-foreground-strong">
                  {education.course[language]}
                </h4>
                <p className="mt-0.5 font-mono text-xs text-foreground-muted">
                  {education.institution}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-accent">
                {education.startYear} —{" "}
                {education.endYear ?? (language === "pt" ? "atual" : "present")}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-sm font-medium text-accent">
            <span aria-hidden="true">##</span>{" "}
            {t.education.complementaryCourses}
          </h3>
          <ul className="space-y-2">
            {courses.map((c) => (
              <li
                key={c.course.pt}
                className="flex flex-col gap-1 rounded-md border border-border bg-card px-5 py-4 transition-colors hover:border-accent/60 hover:bg-card sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h4 className="font-mono text-sm font-medium text-foreground-strong">
                    {c.course[language]}
                  </h4>
                  <p className="mt-0.5 font-mono text-xs text-foreground-muted">
                    {c.institution} · {c.hours}h
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-accent">
                  {t.education.months[c.completionMonth - 1]}/{c.completionYear}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
