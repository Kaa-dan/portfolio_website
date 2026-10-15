import { resume } from "@/data/resume";
import { Chip } from "./Chip";
import { RichText } from "./RichText";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-10 border-l-2 border-border pl-6 sm:pl-8">
        {resume.experience.map((job) => (
          <li key={job.period} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-2 -left-[33px] size-4 rounded-full border-4 border-background bg-accent sm:-left-[41px]"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="font-mono text-sm text-muted">{job.period}</p>
            </div>
            <p className="mt-1 font-medium text-accent">
              {job.company} <span className="text-muted">· {job.location}</span>
            </p>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-muted marker:text-accent">
              {job.bullets.map((b) => (
                <li key={b}>
                  <RichText text={b} />
                </li>
              ))}
            </ul>
            <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
