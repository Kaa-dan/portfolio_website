"use client";

import { useEffect, useState } from "react";
import { bookingHref, bookingIsExternal } from "@/data/resume";
import { Button } from "./Button";
import { MenuIcon, PlusIcon } from "./Icons";
import { navLinks } from "./nav-links";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="rounded-full p-2 text-muted transition-colors hover:bg-accent-soft hover:text-foreground"
      >
        {open ? <PlusIcon className="size-5 rotate-45" /> : <MenuIcon className="size-5" />}
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-border bg-background px-5 pt-2 pb-6 shadow-lg"
      >
        <ul className="flex flex-col">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-3 text-lg font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Button href={bookingHref} external={bookingIsExternal} onClick={() => setOpen(false)} className="mt-5 w-full">
          Book a free call
        </Button>
      </div>
    </div>
  );
}
