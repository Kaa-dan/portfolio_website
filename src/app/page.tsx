import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { Work } from "@/components/Work";
import { resume } from "@/data/resume";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${resume.name}: ${resume.title}`,
  url: resume.siteUrl,
  description: resume.headline,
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <Work />
        <Process />
        <About />
        <Skills />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
