import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BookButton } from "@/components/site/book-button";
import { Logo } from "@/components/site/logo";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-lg">
      <div className="page-width flex h-20 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="rounded-sm text-base text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <BookButton className="hidden md:inline-flex" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-lg text-primary focus-visible:outline-2 focus-visible:outline-ring md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full animate-in bg-background shadow-soft duration-300 fade-in-0 slide-in-from-top-2 md:hidden"
        >
          <nav aria-label="Main" className="page-width flex flex-col pt-2 pb-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="py-3.5 text-2xl text-primary"
              >
                {link.label}
              </Link>
            ))}
            <BookButton size="xl" className="mt-5" onNavigate={() => setOpen(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}
