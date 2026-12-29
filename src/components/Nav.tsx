import { bookingHref, bookingIsExternal } from "@/data/resume";
import { Button } from "./Button";
import { MobileMenu } from "./MobileMenu";
import { navLinks } from "./nav-links";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-dashed border-border bg-background/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="font-hand text-3xl leading-none font-semibold tracking-tight">
          Nithin Raj<span className="text-accent">.</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Button href={bookingHref} external={bookingIsExternal} className="hidden px-4 py-2 sm:inline-flex">
            Book a call
          </Button>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
