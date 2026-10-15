import { resume } from "@/data/resume";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";
import { Section } from "./Section";

const { email, phone, linkedin, github } = resume.contact;

const items = [
  { label: "Email", value: email, href: `mailto:${email}`, Icon: MailIcon },
  { label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}`, Icon: PhoneIcon },
  { label: "LinkedIn", value: "in/nithin-s-73069425b", href: linkedin, Icon: LinkedInIcon, external: true },
  { label: "GitHub", value: "github.com/Kaa-dan", href: github, Icon: GitHubIcon, external: true },
];

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="mb-8 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
        Open to frontend leadership roles and interesting projects. Let&apos;s talk.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map(({ label, value, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <span className="rounded-xl bg-accent-soft p-3 text-accent">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{label}</span>
                <span className="block truncate font-medium group-hover:text-accent">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
