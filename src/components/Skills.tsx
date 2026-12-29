import { resume } from "@/data/resume";
import { Chip } from "./Chip";

export function Skills() {
  return (
    <section aria-labelledby="stack-title" className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="reveal rounded-2xl border border-dashed border-border p-7 sm:p-10">
        <h3 id="stack-title" className="mb-8 font-hand text-2xl text-pen">
          my toolbox
        </h3>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {resume.skills.map((s) => (
            <div key={s.group}>
              <dt className="mb-2.5 text-sm font-semibold">{s.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
