import type { ReactNode } from "react";
import {
  AppIcon,
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  GaugeIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MonitorIcon,
  ServerIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { ThemeToggle } from "@/components/ThemeToggle";
import { hiringHref, projectHref, resume, type ServiceIcon } from "@/data/resume";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resume.name,
  jobTitle: resume.title,
  url: resume.siteUrl,
  email: `mailto:${resume.contact.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  sameAs: [resume.contact.linkedin, resume.contact.github],
  knowsAbout: resume.skills.flatMap((g) => g.items),
  makesOffer: resume.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title } })),
};

const serviceIcons: Record<ServiceIcon, (p: { className?: string }) => ReactNode> = {
  app: AppIcon,
  sparkles: SparklesIcon,
  server: ServerIcon,
  monitor: MonitorIcon,
  gauge: GaugeIcon,
  users: UsersIcon,
};

const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#faq", label: "FAQ" },
];

/** Renders **double asterisks** as emphasized text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-foreground">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function SectionHeading({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="reveal max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-4xl leading-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-pretty text-muted">{intro}</p>}
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="rounded-full border border-border px-3 py-1 text-sm text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean;
}) {
  const styles =
    variant === "primary"
      ? "bg-accent text-on-accent hover:bg-accent-strong"
      : "border border-border bg-surface text-foreground hover:border-foreground/30";
  return (
    <a
      href={href}
      download={download || undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-medium transition-colors ${styles}`}
    >
      {children}
    </a>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((p) => (
        <li key={p} className="flex gap-3">
          <CheckIcon className="mt-1 size-5 shrink-0 text-accent" />
          <span className="text-muted">
            <Rich text={p} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const { hero, paths, contact } = resume;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2">
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-foreground font-serif text-lg text-background">
              N
            </span>
            <span className="leading-tight">
              <span className="block font-semibold">{resume.name}</span>
              <span className="block text-sm text-muted">{resume.title}</span>
            </span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] text-muted md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85">
              Contact
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero */}
        <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title" className="mt-5 max-w-4xl font-serif text-5xl leading-[1.04] tracking-tight text-balance sm:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-pretty text-muted">
            <Rich text={hero.subhead} />
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {hero.status.map((s) => (
              <li key={s} className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2 text-sm">
                <span className="status-dot size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={projectHref}>
              Start a project <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href={resume.resumeUrl} variant="secondary" download>
              <DownloadIcon className="size-4" /> Download résumé
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
              <LinkedInIcon className="size-4" /> LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground">
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <LocalTime timeZone={resume.timeZone} place={resume.place} withStatus={false} />
          </div>
        </section>

        {/* Stats */}
        <section aria-label="Highlights" className="border-y border-border bg-surface">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-5 py-12 sm:px-8 lg:grid-cols-4">
            {resume.stats.map((s) => (
              <div key={s.value} className="reveal">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-serif text-5xl text-accent">{s.value}</span>
                  <span className="mt-2 block text-[0.95rem] leading-snug text-pretty text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Two ways to work together */}
        <section aria-labelledby="paths-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading id="paths-title" eyebrow="Work with me" title="Two ways we can work together" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="reveal flex flex-col rounded-3xl border border-border bg-surface p-8 sm:p-10">
              <p className="text-sm font-medium text-muted">{paths.hiring.label}</p>
              <h3 className="mt-2 font-serif text-3xl leading-snug">{paths.hiring.title}</h3>
              <p className="mt-4 text-pretty text-muted">{paths.hiring.body}</p>
              <div className="mt-6 flex-1">
                <CheckList items={paths.hiring.points} />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={resume.resumeUrl} download>
                  <DownloadIcon className="size-4" /> Résumé (PDF)
                </ButtonLink>
                <ButtonLink href={hiringHref} variant="secondary">
                  <MailIcon className="size-4" /> Email me about a role
                </ButtonLink>
              </div>
            </article>

            <article className="reveal flex flex-col rounded-3xl border border-accent/25 bg-accent-soft p-8 sm:p-10">
              <p className="text-sm font-medium text-accent">{paths.freelance.label}</p>
              <h3 className="mt-2 font-serif text-3xl leading-snug">{paths.freelance.title}</h3>
              <p className="mt-4 text-pretty text-muted">{paths.freelance.body}</p>
              <div className="mt-6 flex-1">
                <CheckList items={paths.freelance.points} />
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={projectHref}>
                  Tell me about your project <ArrowRightIcon className="size-4" />
                </ButtonLink>
                <ButtonLink href="#process" variant="secondary">
                  How I work
                </ButtonLink>
              </div>
            </article>
          </div>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-title" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <SectionHeading
              id="services-title"
              eyebrow="Services"
              title="If it's software, I can build it."
              intro="These are the projects I'm asked for most often, from a first MVP to the AI features and backend behind it."
            />
            <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {resume.services.map((s) => {
                const Icon = serviceIcons[s.icon];
                return (
                  <article key={s.title} className="reveal flex flex-col bg-surface p-8">
                    <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-pretty text-muted">{s.outcome}</p>
                    <ul className="mt-5 space-y-1.5 text-[0.95rem] text-muted">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-2">
                          <span aria-hidden="true" className="text-accent">
                            —
                          </span>
                          {it}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <div className="reveal mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-border p-8 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-pretty text-muted">{resume.servicesNote}</p>
              <ButtonLink href={projectHref} variant="secondary">
                Ask me <ArrowRightIcon className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading id="work-title" eyebrow="Selected work" title="Problems I've solved" />
          <div className="mt-12 divide-y divide-border border-y border-border">
            {resume.caseStudies.map((c) => (
              <article key={c.title} className="reveal grid gap-6 py-10 md:grid-cols-[13rem_1fr] md:gap-12">
                <div>
                  <p className="font-serif text-5xl text-accent">{c.metric.value}</p>
                  <p className="mt-1 text-sm text-muted">{c.metric.label}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">{c.context}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{c.title}</h3>
                  <div className="mt-4 grid gap-4 text-pretty text-muted sm:grid-cols-2 sm:gap-8">
                    <p>
                      <span className="mb-1 block text-sm font-medium text-foreground">The problem</span>
                      {c.problem}
                    </p>
                    <p>
                      <span className="mb-1 block text-sm font-medium text-foreground">What I did</span>
                      <Rich text={c.approach} />
                    </p>
                  </div>
                  <div className="mt-5">
                    <Chips items={c.stack} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" aria-labelledby="experience-title" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading id="experience-title" eyebrow="Experience" title="Where I've worked" />
              <ButtonLink href={resume.resumeUrl} variant="secondary" download>
                <DownloadIcon className="size-4" /> Full résumé
              </ButtonLink>
            </div>

            <ol className="mt-12 space-y-12">
              {resume.experience.map((j) => (
                <li key={j.period} className="reveal grid gap-4 md:grid-cols-[13rem_1fr] md:gap-12">
                  <div className="text-sm text-muted">
                    <p className="font-medium text-foreground">{j.period}</p>
                    <p>{j.location}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">
                      {j.role} <span className="font-normal text-muted">· {j.company}</span>
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-pretty text-muted">
                      {j.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>
                            <Rich text={b} />
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      <Chips items={j.stack} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="reveal mt-20 rounded-3xl border border-border p-8 sm:p-10">
              <h3 className="font-serif text-3xl">Toolkit</h3>
              <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {resume.skills.map((g) => (
                  <div key={g.group} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-border pb-4">
                    <dt className="text-sm font-medium">{g.group}</dt>
                    <dd className="text-[0.95rem] text-muted">{g.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" aria-labelledby="process-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <SectionHeading
            id="process-title"
            eyebrow="How I work"
            title="Simple, transparent, no surprises"
            intro="For freelance projects, this is what working together looks like."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {resume.process.map((p, i) => (
              <li key={p.title} className="reveal rounded-3xl border border-border bg-surface p-7">
                <span className="font-serif text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] text-pretty text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-border bg-surface">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
            <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions people ask" />
            <div className="reveal divide-y divide-border border-y border-border">
              {resume.faq.map((f) => (
                <details key={f.q} name="faq">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium">
                    {f.q}
                    <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-border text-accent transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 text-pretty text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="reveal rounded-[2rem] bg-foreground px-8 py-14 text-background sm:px-14 sm:py-16">
            <p className="eyebrow !text-background/60">Contact</p>
            <h2 id="contact-title" className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-balance sm:text-6xl">
              Hiring, or have a project in mind? Let&apos;s talk.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-background/70">{contact.responseTime}</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-8 inline-block font-serif text-2xl underline decoration-background/30 underline-offset-8 transition-colors hover:decoration-background sm:text-4xl"
            >
              {contact.email}
            </a>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={projectHref} className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 font-medium text-foreground transition-opacity hover:opacity-90">
                Start a project <ArrowRightIcon className="size-4" />
              </a>
              <a href={hiringHref} className="inline-flex items-center gap-2 rounded-full border border-background/25 px-5 py-3 font-medium transition-colors hover:border-background/60">
                Discuss a role
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-background/25 px-5 py-3 font-medium transition-colors hover:border-background/60"
              >
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {resume.name} · {resume.location}
          </p>
          <div className="flex gap-5">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              LinkedIn
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-foreground">
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
