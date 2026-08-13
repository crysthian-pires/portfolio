import { skillIcons, skillLabels } from "@/lib/skillIcons";

export default function SkillBadges({ skills }: { skills: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => {
        const Icon = skillIcons[skill];
        return (
          <span
            key={skill}
            className="flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-xs text-foreground-strong"
          >
            {Icon ? <Icon size={14} /> : null}
            {skillLabels[skill] ?? (Icon ? "" : skill)}
          </span>
        );
      })}
    </div>
  );
}
