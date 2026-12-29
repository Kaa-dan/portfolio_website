import { resume } from "@/data/resume";
import { Section } from "./Section";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="what I do"
      title="Things I can help you with"
      intro="New product, a website, or an existing app that's grown messy. You'll work with me directly, not an account manager."
    >
      <ol className="border-t border-foreground/80">
        {resume.services.map((s, i) => (
          <li
            key={s.title}
            className="reveal group grid gap-3 border-b border-dashed border-border py-8 transition-colors hover:bg-surface/60 @3xl:grid-cols-[5rem_1fr_1.2fr] @3xl:gap-8 @3xl:px-3"
          >
            <span className="font-hand text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-3xl leading-tight transition-transform group-hover:translate-x-1">{s.title}</h3>
            <div>
              <p className="text-lg text-pretty">{s.outcome}</p>
              <p className="mt-2 text-sm text-muted">{s.items.join("  ·  ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
