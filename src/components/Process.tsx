import { resume } from "@/data/resume";
import { Section } from "./Section";

export function Process() {
  return (
    <Section
      id="process"
      band
      eyebrow="how it works"
      title="No surprises, start to finish"
      intro="You'll always know what's being built, what it costs and when it'll be done."
    >
      <ol className="grid gap-x-10 gap-y-12 @2xl:grid-cols-2 @5xl:grid-cols-4">
        {resume.process.map((step, i) => (
          <li key={step.title} className="reveal">
            <span className="grid size-12 place-items-center rounded-full border-2 border-dashed border-pen font-hand text-3xl text-pen">
              {i + 1}
            </span>
            <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
            <p className="mt-2 text-pretty text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
