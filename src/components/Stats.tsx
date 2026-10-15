import { resume } from "@/data/resume";

export function Stats() {
  return (
    <section aria-label="Highlights" className="reveal">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
        {resume.stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse gap-1 bg-surface p-5 last:col-span-2 sm:last:col-span-1">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="text-3xl font-bold tracking-tight text-accent">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
