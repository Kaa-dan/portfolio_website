"use client";

import { useEffect, useRef } from "react";
import { paths, type Path } from "@/data/paths";
import { bookingHref, bookingIsExternal, resume } from "@/data/resume";
import { LocalTime } from "../LocalTime";
import { VideoHello } from "../VideoHello";
import { After, Me, Them } from "./Bubbles";
import { choosePath, usePath } from "./usePath";

const ext = bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
const plain = (t: string) => t.replace(/\*+/g, "");

function Choices({ current, compact }: { current?: string; compact?: boolean }) {
  return (
    <ul className={`flex flex-wrap justify-end gap-2.5 ${compact ? "" : "sm:gap-3"}`} aria-label="Pick an answer">
      {paths.map((p) => (
        <li key={p.id}>
          <button
            type="button"
            onClick={() => choosePath(p.id)}
            aria-pressed={current === p.id}
            className={`rounded-full border-2 px-4 py-2.5 text-left font-medium transition-all hover:-translate-y-0.5 ${
              current === p.id
                ? "border-accent bg-accent text-on-accent"
                : "border-accent/70 text-accent hover:bg-accent hover:text-on-accent"
            } ${compact ? "text-sm" : "text-[0.98rem]"}`}
          >
            {p.answer}
          </button>
        </li>
      ))}
    </ul>
  );
}

function CaseCard({ index }: { index: number }) {
  const c = resume.caseStudies[index];
  return (
    <article className="flex flex-col rounded-3xl border border-border bg-surface p-7">
      <p className="font-serif text-6xl leading-none text-accent">{c.metric.value}</p>
      <p className="mt-1 text-sm text-muted">{c.metric.label}</p>
      <h4 className="mt-6 text-xl font-semibold tracking-tight">{c.title}</h4>
      <p className="mt-2 text-sm text-muted">{c.problem}</p>
      <p className="mt-2 text-sm">{plain(c.approach)}</p>
      <p className="mt-auto pt-5 font-mono text-xs text-muted">{c.stack.join(" · ")}</p>
    </article>
  );
}

function Plan({ path, d }: { path: Path; d: number }) {
  const services = resume.services.filter((s) => path.services.includes(s.title));
  const mail = `mailto:${resume.contact.email}?subject=${encodeURIComponent(path.emailSubject)}&body=${encodeURIComponent(
    "Hi Nithin,\n\nA bit about my project:\n\nWhat I'd like to get done:\n\nRough timeline:\n",
  )}`;
  const browsing = path.id === "browsing";

  return (
    <After d={d} className="mt-12 space-y-6">
      {!browsing && (
        <section className="rounded-[2rem] bg-surface p-7 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.4)] ring-1 ring-border sm:p-10">
          <p className="font-hand text-2xl text-accent">for you, specifically</p>
          <h3 className="mt-1 font-serif text-4xl leading-tight sm:text-5xl">Here&apos;s what I&apos;d suggest</h3>
          <div className="mt-8 grid gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="text-sm font-semibold tracking-wide text-muted uppercase">What you get</p>
              <ul className="mt-4 space-y-3">
                {path.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-[1.05rem]">
                    <span aria-hidden="true" className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-xs text-accent">
                      ✓
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
              {path.proof && (
                <>
                  <p className="mt-8 text-sm font-semibold tracking-wide text-muted uppercase">Why me</p>
                  <ul className="mt-3 space-y-2 text-muted">
                    {path.proof.map((p) => (
                      <li key={p}>· {p}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <dl className="space-y-5 rounded-3xl bg-accent-soft/60 p-6">
              <div>
                <dt className="text-sm font-semibold tracking-wide text-muted uppercase">Timeline</dt>
                <dd className="mt-1 font-serif text-2xl leading-snug">{path.timeline}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold tracking-wide text-muted uppercase">How it&apos;s priced</dt>
                <dd className="mt-1 font-serif text-2xl leading-snug">{path.engagement}</dd>
              </div>
              {services.map((s) => (
                <div key={s.title}>
                  <dt className="text-sm font-semibold tracking-wide text-muted uppercase">{s.title}</dt>
                  <dd className="mt-1 text-sm text-muted">{s.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {browsing && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resume.services.map((s) => (
            <div key={s.title} className="rounded-3xl border border-border bg-surface p-6">
              <h4 className="font-serif text-2xl leading-tight">{s.title}</h4>
              <p className="mt-2 text-muted">{s.outcome}</p>
            </div>
          ))}
        </section>
      )}

      {path.caseStudies.length > 0 && (
        <section>
          <p className="mt-10 mb-4 font-hand text-2xl text-accent">
            {path.caseStudies.length === 1 ? "something similar I've done" : "things I've done"}
          </p>
          <div className={`grid gap-4 ${path.caseStudies.length === 2 ? "md:grid-cols-2" : path.caseStudies.length > 2 ? "md:grid-cols-2 lg:grid-cols-3" : "max-w-xl"}`}>
            {path.caseStudies.map((i) => (
              <CaseCard key={i} index={i} />
            ))}
          </div>
        </section>
      )}

      <section>
        <p className="mt-10 mb-4 font-hand text-2xl text-accent">how it would go</p>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resume.process.map((s, i) => (
            <li key={s.title} className="rounded-3xl border border-border p-6">
              <span className="grid size-9 place-items-center rounded-full bg-accent font-semibold text-on-accent">{i + 1}</span>
              <h4 className="mt-4 font-semibold">{s.title}</h4>
              <p className="mt-1 text-sm text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10 rounded-[2rem] bg-accent p-8 text-on-accent sm:p-12">
        <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
          {browsing ? "Whenever you're ready." : "Sound about right?"}
        </h3>
        <p className="mt-3 max-w-xl text-lg opacity-85">
          Tell me a little about it. You&apos;ll get an honest answer and a clear next step, even if I&apos;m not the right fit.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={bookingHref} {...ext} className="rounded-full bg-sun px-7 py-4 text-center text-lg font-semibold text-[#1b2a24] transition-transform hover:-translate-y-0.5">
            Book a free 30-min call
          </a>
          <a href={mail} className="rounded-full border-2 border-on-accent/40 px-7 py-4 text-center text-lg font-semibold transition-colors hover:bg-on-accent/10">
            Email me about this
          </a>
        </div>
        <p className="mt-6 text-sm opacity-75">
          <LocalTime timeZone={resume.timeZone} place={resume.place} />
        </p>
      </section>
    </After>
  );
}

export function Chat() {
  const chosen = usePath();
  const path = paths.find((p) => p.id === chosen);
  const answerRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Bring the visitor's answer into view when they pick one (not on first load from a shared link).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (path) answerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [path]);

  return (
    <div>
      <div className="flex flex-col gap-3">
        <Them d={0.2}>
          <span className="text-2xl">Hi! I&apos;m Nithin 👋</span>
        </Them>
        <Them d={1.1}>
          I&apos;m a freelance software engineer in {resume.place}, India. I&apos;ve spent five years building for the web, and
          today I lead a team of 21 engineers.
        </Them>
        {resume.videoUrl && (
          <Them d={2} wide>
            <VideoHello src={resume.videoUrl} title={`Video introduction from ${resume.name}`} className="-mx-2 w-[min(30rem,75vw)] rounded-xl" />
            <span className="mt-2 block text-sm text-muted">a quick hello, in case you prefer faces to text</span>
          </Them>
        )}
        <Them d={resume.videoUrl ? 2.9 : 2}>
          <span className="font-serif text-3xl leading-tight">What brings you here?</span>
        </Them>
      </div>

      <After d={resume.videoUrl ? 4 : 3.1} className="mt-6">
        <Choices current={path?.id} />
      </After>

      {path && (
        <div key={path.id} ref={answerRef} className="mt-10 scroll-mt-28">
          <Me>{path.answer}</Me>
          <div className="mt-4 flex flex-col gap-3">
            {path.reply.map((r, i) => (
              <Them key={r} d={0.4 + i * 1.3}>
                {r}
              </Them>
            ))}
          </div>
          <Plan path={path} d={0.6 + path.reply.length * 1.3} />
          <After d={1.2 + path.reply.length * 1.3} className="mt-14">
            <p className="mb-3 text-right font-hand text-2xl text-muted">not quite it? pick another answer</p>
            <Choices current={path.id} compact />
          </After>
        </div>
      )}
    </div>
  );
}
