/* eslint-disable @next/next/no-img-element */
import { bookingHref, bookingIsExternal, resume } from "@/data/resume";
import { Button } from "./Button";
import { Arrow, Star, Underline } from "./Doodles";
import { RichText } from "./RichText";

// "*word*" in the headline gets a hand-drawn underline.
function Headline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") ? (
          <span key={i} className="relative inline-block italic">
            {part.slice(1, -1)}
            <Underline className="absolute -bottom-2 left-0 h-4 w-full text-accent" />
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

function StickyNote() {
  const [title, ...lines] = resume.stickyNote;
  return (
    <div className="relative w-64 rotate-3 bg-[#fff3a8] p-6 pt-8 font-hand text-2xl leading-snug text-[#3a3320] shadow-[0_18px_30px_-12px_rgb(0_0_0/0.35)] dark:bg-[#e9d97a]">
      {/* a bit of tape */}
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-white/60 shadow-sm dark:bg-white/40" />
      <p className="font-bold underline decoration-wavy decoration-1 underline-offset-4">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {lines.map((l) => (
          <li key={l}>– {l}</li>
        ))}
      </ul>
    </div>
  );
}

function Polaroid() {
  return (
    <figure className="w-56 -rotate-4 bg-white p-3 pb-2 shadow-[0_18px_30px_-12px_rgb(0_0_0/0.35)]">
      <img src={resume.photo} alt={`Photo of ${resume.name}`} className="aspect-square w-full object-cover" />
      <figcaption className="mt-2 text-center font-hand text-xl text-neutral-700">{resume.photoCaption}</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="inline-flex items-center gap-2.5 text-sm text-muted">
            <span className="pulse-dot relative size-2 rounded-full bg-emerald-600" aria-hidden="true" />
            {resume.availability}
          </p>

          <p className="mt-8 font-hand text-3xl text-pen -rotate-2 origin-left sm:text-4xl">{resume.hello}</p>
          <h1 className="mt-2 max-w-3xl font-serif text-5xl leading-[1.05] text-balance sm:text-7xl">
            <Headline text={resume.headline} />
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            <RichText text={resume.subhead} />
          </p>

          <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button href={bookingHref} external={bookingIsExternal} className="px-6 py-3.5 text-base">
              Let&apos;s talk about your project
            </Button>
            <Button href="#work" variant="secondary" className="px-6 py-3.5 text-base">
              See what I&apos;ve done
            </Button>
            <p className="pointer-events-none absolute top-full left-24 hidden items-start gap-1 pt-2 font-hand text-xl text-pen sm:flex">
              <Arrow className="mt-[-6px] h-10 w-14 -scale-x-100 -rotate-12" />
              <span className="mt-6 -rotate-3">free 30-min call, no strings attached</span>
            </p>
          </div>
        </div>

        <div className="relative mx-auto flex flex-col items-center gap-6 lg:mx-0">
          <Star className="absolute -top-10 -left-8 size-10 text-accent" />
          {resume.photo && <Polaroid />}
          <StickyNote />
        </div>
      </div>
    </section>
  );
}
