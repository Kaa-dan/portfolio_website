import { bookingHref, bookingIsExternal, resume } from "@/data/resume";
import { Button } from "./Button";
import { CopyEmail } from "./CopyEmail";
import { Arrow } from "./Doodles";

const { email, responseTime, linkedin } = resume.contact;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="reveal mx-auto max-w-5xl">
        <p className="mb-6 text-center font-hand text-3xl text-pen -rotate-1">so, what are you building?</p>

        {/* A postcard */}
        <div className="relative grid rounded-sm border border-border bg-surface shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)] md:grid-cols-[1.3fr_1fr] md:rotate-[-0.4deg]">
          <div className="p-8 sm:p-12 md:border-r md:border-dashed md:border-border">
            <h2 id="contact-title" className="font-serif text-4xl leading-tight text-balance sm:text-5xl">
              Tell me about your project.
            </h2>
            <p className="mt-5 text-lg text-pretty text-muted">
              A few lines is enough: what you&apos;re building, where you&apos;re stuck, and when you&apos;d like it done.
              You&apos;ll get an honest answer and a clear next step, even if I&apos;m not the right fit.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href={bookingHref} external={bookingIsExternal} className="px-6 py-3.5 text-base">
                Book a free 30-min call
              </Button>
            </div>
            <p className="mt-8 font-hand text-3xl text-pen">— {resume.signoff}</p>
          </div>

          <div className="relative flex flex-col justify-end gap-6 p-8 pt-32 sm:p-12 sm:pt-32 md:pt-12">
            <div className="stamp absolute top-6 right-6 grid size-20 rotate-6 place-items-center bg-accent p-2">
              <div className="grid size-full place-items-center border border-on-accent/60 text-center font-hand text-lg leading-tight text-on-accent">
                Kerala
                <br />
                India
              </div>
            </div>
            <Arrow className="hidden h-12 w-16 rotate-[100deg] text-pen md:block" />
            <dl className="space-y-5">
              <div className="border-b border-foreground/40 pb-2">
                <dt className="font-hand text-xl text-muted">write to</dt>
                <dd>
                  <a href={`mailto:${email}?subject=Project%20enquiry`} className="font-serif text-2xl break-all hover:text-accent">
                    {email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-foreground/40 pb-2">
                <dt className="font-hand text-xl text-muted">or find me on</dt>
                <dd>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="font-serif text-2xl hover:text-accent">
                    LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span>{responseTime}</span>
              <CopyEmail email={email} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
