import { resume } from "@/data/resume";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./Icons";

export function Hero() {
  return (
    <section id="top" className="pt-20 pb-12 sm:pt-28">
      <p className="mb-4 font-mono text-sm text-accent">Hi, I&apos;m</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{resume.name}</h1>
      <p className="mt-3 text-xl font-medium text-muted sm:text-2xl">
        {resume.title} <span aria-hidden="true">·</span>{" "}
        <span className="text-foreground">{resume.tagline}</span>
      </p>
      <p className="mt-6 max-w-2xl text-lg text-muted">{resume.pitch}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={resume.resumeUrl}
          download
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-background transition-opacity hover:opacity-90"
        >
          <DownloadIcon /> Download resume
        </a>
        <a
          href="#contact"
          className="inline-flex items-center rounded-lg border border-border bg-surface px-5 py-3 font-medium transition-colors hover:border-accent"
        >
          Get in touch
        </a>
        <a
          href={resume.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="rounded-lg p-3 text-muted transition-colors hover:text-foreground"
        >
          <GitHubIcon className="size-6" />
        </a>
        <a
          href={resume.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="rounded-lg p-3 text-muted transition-colors hover:text-foreground"
        >
          <LinkedInIcon className="size-6" />
        </a>
      </div>
    </section>
  );
}
