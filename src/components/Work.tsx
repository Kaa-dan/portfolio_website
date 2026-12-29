import { resume } from "@/data/resume";
import { Chip } from "./Chip";
import { Circle } from "./Doodles";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import { RichText } from "./RichText";
import { Section } from "./Section";

export function Work() {
  const { caseStudies, projects } = resume;
  return (
    <Section
      id="work"
      eyebrow="some things I've done"
      title="A few problems I've solved"
      intro="Most of my work is under NDA, so I've left the names out. The problems and the numbers are real."
    >
      <ol className="space-y-6">
        {caseStudies.map((c, i) => (
          <li
            key={c.title}
            className="reveal grid gap-8 rounded-2xl border border-border bg-surface p-7 shadow-[0_1px_0_var(--border)] sm:p-10 @4xl:grid-cols-[1fr_15rem]"
          >
            <div>
              <p className="text-sm text-muted">
                <span className="font-hand text-xl text-accent">#{i + 1}</span> &nbsp;{c.context}
              </p>
              <h3 className="mt-2 font-serif text-3xl leading-tight text-balance sm:text-4xl">{c.title}</h3>
              <dl className="mt-6 grid gap-6 @2xl:grid-cols-2">
                <div>
                  <dt className="text-sm font-semibold">The problem</dt>
                  <dd className="mt-1.5 text-muted">{c.problem}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold">What I did</dt>
                  <dd className="mt-1.5 text-muted">
                    <RichText text={c.approach} />
                  </dd>
                </div>
              </dl>
              <ul aria-label="Tech used" className="mt-7 flex flex-wrap gap-2">
                {c.stack.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <div className="relative px-8 py-6">
                <Circle className="absolute inset-0 size-full text-accent" />
                <p className="font-hand text-5xl leading-none font-bold text-foreground sm:text-6xl">{c.metric.value}</p>
              </div>
              <p className="mt-1 font-hand text-2xl text-pen">{c.metric.label}</p>
            </div>
          </li>
        ))}
      </ol>

      {projects.length > 0 && (
        <>
          <h3 className="mt-20 mb-8 font-serif text-3xl">Projects</h3>
          <ul className="grid gap-5 @2xl:grid-cols-2">
            {projects.map((p) => (
              <li key={p.name} className="reveal flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" loading="lazy" className="aspect-video w-full border-b border-border object-cover" />
                )}
                <div className="flex flex-1 flex-col p-7">
                  <h4 className="text-xl font-semibold">{p.name}</h4>
                  <p className="mt-2 flex-1 text-muted">{p.description}</p>
                  <ul aria-label="Tech used" className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-5 text-sm font-semibold">
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
                        Live site <ArrowUpRightIcon className="size-4" />
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-foreground">
                        <GitHubIcon className="size-4" /> Code
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
