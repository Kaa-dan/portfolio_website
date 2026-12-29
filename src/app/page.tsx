/* eslint-disable @next/next/no-img-element */
import { LocalTime } from "@/components/LocalTime";
import { Chat } from "@/components/path/Chat";
import { ThemeToggle } from "@/components/ThemeToggle";
import { resume } from "@/data/resume";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${resume.name}: ${resume.title}`,
  url: resume.siteUrl,
  description: "Freelance software engineer building websites, web apps and MVPs with React, Next.js and TypeScript.",
  areaServed: "Worldwide",
  email: resume.contact.email,
  founder: {
    "@type": "Person",
    name: resume.name,
    jobTitle: resume.title,
    url: resume.siteUrl,
    sameAs: [resume.contact.linkedin, resume.contact.github],
  },
  knowsAbout: resume.services.map((s) => s.title),
};

function Avatar({ className = "" }: { className?: string }) {
  return resume.photo ? (
    <img src={resume.photo} alt={`Photo of ${resume.name}`} className={`rounded-full object-cover ${className}`} />
  ) : (
    <span aria-hidden="true" className={`grid place-items-center rounded-full bg-accent font-serif text-on-accent ${className}`}>
      N
    </span>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="relative">
              <Avatar className="size-11 text-xl" />
              <span className="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-2 ring-background" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <p className="font-semibold">{resume.name}</p>
              <p className="text-sm text-muted">
                <LocalTime timeZone={resume.timeZone} place={resume.place} withStatus={false} />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="hidden text-sm text-muted sm:block">{resume.availability}</p>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-5 pt-10 pb-24 sm:px-8 sm:pt-16">
          <Chat />
        </div>

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <p className="flex items-center gap-4 text-sm text-muted before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
            or keep scrolling for the usual stuff
          </p>
        </div>

        <section id="about" aria-labelledby="about-title" className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="reveal">
              <h2 id="about-title" className="font-serif text-5xl leading-tight">
                A bit about me
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-pretty text-muted">
                {resume.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-6 font-hand text-4xl text-accent">{resume.signoff}</p>
            </div>
            <div className="reveal">
              <ol className="space-y-6">
                {resume.experience.map((j) => (
                  <li key={j.period} className="rounded-3xl border border-border bg-surface p-6">
                    <p className="text-sm text-muted">{j.period}</p>
                    <p className="mt-1 text-lg font-semibold">{j.role}</p>
                    <p className="text-muted">{j.company}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                <a href={resume.resumeUrl} download className="text-accent underline underline-offset-4">
                  Resume (PDF)
                </a>
                <a href={resume.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground">
                  LinkedIn
                </a>
                <a href={resume.contact.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-foreground">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-5xl px-5 pb-24 sm:px-8">
          <h2 id="faq-title" className="reveal font-serif text-5xl leading-tight">
            Questions people ask
          </h2>
          <div className="reveal mt-8 divide-y divide-border rounded-3xl border border-border bg-surface px-6 sm:px-8">
            {resume.faq.map((f) => (
              <details key={f.q} name="faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium">
                  {f.q}
                  <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent transition-transform">+</span>
                </summary>
                <p className="pb-6 text-pretty text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {resume.name} · {resume.location}
          </p>
          <a href={`mailto:${resume.contact.email}`} className="hover:text-foreground">
            {resume.contact.email}
          </a>
        </div>
      </footer>
    </>
  );
}
