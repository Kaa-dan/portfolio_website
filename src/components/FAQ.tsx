import { resume } from "@/data/resume";
import { PlusIcon } from "./Icons";
import { Section } from "./Section";

export function FAQ() {
  return (
    <Section id="faq" band eyebrow="you might be wondering" title="Questions people usually ask">
      <div className="reveal max-w-3xl divide-y divide-dashed divide-border border-y border-foreground/80">
        {resume.faq.map((f) => (
          <details key={f.q} name="faq" className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-2xl transition-colors hover:text-accent">
              {f.q}
              <PlusIcon className="faq-icon size-5 shrink-0 text-muted transition-transform" />
            </summary>
            <p className="pb-6 text-pretty text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
