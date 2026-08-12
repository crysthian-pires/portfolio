import { experience } from "@/data/experience";
import SkillBadges from "./SkillBadges";

export default function ExperienceTimeline() {
  const categories = Array.from(new Set(experience.map((e) => e.category)));

  return (
    <section id="experiencia" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-12 text-center text-2xl font-bold">
        Experiência Profissional em Projetos Práticos
      </h2>

      <div className="relative border-l-2 border-neutral-300 pl-8">
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <div className="mb-6 -ml-10 flex items-center gap-3">
              <div className="h-4 w-4 rotate-45 bg-neutral-800" />
              <h3 className="font-semibold text-neutral-800">{category}</h3>
            </div>

            <div className="space-y-8">
              {experience
                .filter((item) => item.category === category)
                .map((item) => (
                  <div
                    key={item.company}
                    className="relative -ml-[42px] flex gap-4"
                  >
                    <div className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-neutral-800" />
                    <div className="flex-1">
                      <p className="font-medium">{item.company}</p>
                      {item.role && (
                        <p className="text-sm text-neutral-600">{item.role}</p>
                      )}
                      <p className="text-xs text-neutral-500">
                        {item.startYear}
                        {item.startMonth ? `/${item.startMonth}` : ""} —{" "}
                        {item.endYear ? item.endYear : "Atual"}
                      </p>

                      {item.skills && (
                        <div className="mt-2">
                          <SkillBadges skills={item.skills} />
                        </div>
                      )}

                      {item.clients && (
                        <div className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                          {item.clients.map((client) => (
                            <div key={client.name}>
                              <p className="text-sm font-medium text-neutral-700">
                                {client.name}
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
        ))}
      </div>
    </section>
  );
}
