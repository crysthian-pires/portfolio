import { education, courses } from "@/data/education";

const monthNames = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

export default function EducationTimeline() {
  return (
    <section id="formacao" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-12 text-center text-2xl font-bold">Formação</h2>

      <div className="relative border-l-2 border-border pl-8">
        <div className="mb-6 -ml-10 flex items-center gap-3">
          <div className="h-4 w-4 rotate-45 bg-marker" />
          <div>
            <h3 className="font-semibold text-foreground-strong">
              {education.institution} — Formado
            </h3>
            <p className="text-sm text-foreground-muted">
              {education.startYear} — {education.endYear}
            </p>
          </div>
        </div>
        <div className="mb-12 -ml-[42px] flex gap-4">
          <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-marker" />
          <p className="text-foreground-muted">{education.course}</p>
        </div>

        <div className="mb-6 -ml-10 flex items-center gap-3">
          <div className="h-4 w-4 rotate-45 bg-marker" />
          <h3 className="font-semibold text-foreground-strong">
            Cursos Complementares
          </h3>
        </div>
        <div className="space-y-4">
          {courses.map((c) => (
            <div key={c.course} className="-ml-[42px] flex gap-4">
              <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-marker" />
              <div>
                <p className="text-foreground-strong">{c.course}</p>
                <p className="text-sm text-foreground-muted">
                  {c.institution} · {c.hours}h ·{" "}
                  {monthNames[c.completionMonth - 1]}/{c.completionYear}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
