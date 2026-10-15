import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal py-16 sm:py-20">
      <h2 id={`${id}-title`} className="mb-8 text-sm font-semibold uppercase tracking-widest text-accent">
        {title}
      </h2>
      {children}
    </section>
  );
}
