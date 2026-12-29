import { resume } from "@/data/resume";
import { Squiggle } from "./Doodles";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import { RichText } from "./RichText";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="a bit about me" title="The person you'd be working with">
      <div className="grid gap-14 @4xl:grid-cols-[1.15fr_1fr]">
        <div className="reveal relative rounded-sm border border-border bg-surface p-7 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)] sm:p-10 @4xl:-rotate-[0.6deg]">
          <div className="ruled space-y-8 text-lg leading-8 text-pretty">
            {resume.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 font-hand text-4xl text-pen">{resume.signoff}</p>
          <Squiggle className="mt-1 h-4 w-24 text-pen/60" />

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-dashed border-border pt-6 text-sm font-medium">
            <a href={resume.resumeUrl} download className="inline-flex items-center gap-2 text-accent underline-offset-4 hover:underline">
              <DownloadIcon className="size-4" /> My resume (PDF)
            </a>
            <a href={resume.contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-foreground">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
            <a href={resume.contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-foreground">
              <GitHubIcon className="size-4" /> GitHub
            </a>
          </div>
        </div>

        <div className="reveal">
          <h3 className="mb-6 font-hand text-2xl text-pen">where I&apos;ve been</h3>
          <ol className="space-y-8 border-l-2 border-dashed border-border pl-6">
            {resume.experience.map((job) => (
              <li key={job.period} className="relative">
                <span aria-hidden="true" className="absolute top-2 -left-[31px] size-3 rounded-full border-2 border-accent bg-background" />
                <p className="text-sm text-muted">{job.period}</p>
                <p className="mt-0.5 font-serif text-2xl leading-tight">
                  {job.role} <span className="text-muted italic">at {job.company}</span>
                </p>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {job.bullets.map((b) => (
                    <li key={b}>
                      <RichText text={b} plain />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
