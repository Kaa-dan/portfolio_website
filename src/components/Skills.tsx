import { resume } from "@/data/resume";
import { Chip } from "./Chip";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {resume.skills.map((s) => (
          <div key={s.group} className="rounded-2xl border border-border bg-surface/50 p-5">
            <h3 className="mb-3 font-semibold">{s.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
