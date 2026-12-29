import { resume } from "@/data/resume";
import { Section } from "./Section";

export function Testimonials() {
  if (resume.testimonials.length === 0) return null;
  return (
    <Section id="testimonials" band eyebrow="kind words" title="What clients say">
      <ul className="grid gap-5 @3xl:grid-cols-2">
        {resume.testimonials.map((t) => (
          <li key={t.name} className="reveal">
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
              <blockquote className="flex-1 font-serif text-2xl text-pretty">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="text-muted"> · {t.role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
