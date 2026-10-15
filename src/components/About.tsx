import { resume } from "@/data/resume";
import { RichText } from "./RichText";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <p className="max-w-3xl text-lg text-muted">
        <RichText text={resume.summary} />
      </p>
    </Section>
  );
}
