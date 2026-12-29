import { resume } from "@/data/resume";

export function Stats() {
  return (
    <section aria-label="Results" className="border-y border-dashed border-border bg-band">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 sm:px-8 lg:grid-cols-4">
        {resume.results.map((r) => (
          <div key={r.label} className="reveal flex flex-col-reverse gap-1">
            <dt className="max-w-[14rem] text-sm text-pretty text-muted">{r.label}</dt>
            <dd className="font-serif text-5xl sm:text-6xl">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
