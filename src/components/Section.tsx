import type { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  band?: boolean;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, intro, band, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`@container py-20 sm:py-28 ${band ? "border-y border-dashed border-border bg-band" : ""}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="reveal mb-12 max-w-2xl">
          <p className="font-hand text-2xl text-pen -rotate-2 origin-left">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-1 font-serif text-4xl leading-tight text-balance sm:text-5xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg text-pretty text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
