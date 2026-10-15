import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { resume } from "@/data/resume";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © 2026 {resume.name}. Built with Next.js & Tailwind CSS.
      </footer>
    </>
  );
}
