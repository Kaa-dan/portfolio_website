import { resume } from "@/data/resume";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const links = [
  { href: `mailto:${resume.contact.email}`, label: "Email", Icon: MailIcon },
  { href: resume.contact.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: resume.contact.github, label: "GitHub", Icon: GitHubIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-dashed border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {resume.name}. Designed and built by me in Kerala{" "}
          <span aria-hidden="true">☕</span>
        </p>
        <ul className="flex items-center gap-2">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="block rounded-full p-2 transition-colors hover:bg-accent-soft hover:text-foreground"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
