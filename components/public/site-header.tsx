"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Absolute path + hash ("/#experience"), not a bare "#experience" — these
// sections only exist on the homepage. A bare hash on any other route
// (an article, /insights, /cv, /contact) just appends the fragment to
// whatever URL you're already on instead of navigating home first.
const NAV_LINKS = [
  { href: "/#profile", label: "Profile" },
  { href: "/#experience", label: "Experience" },
  { href: "/#acca", label: "ACCA" },
  { href: "/#insights", label: "Insights" },
];

const SECTION_IDS = ["profile", "experience", "acca", "education", "recommendations", "insights", "contact"];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur transition-[padding] duration-200",
          scrolled ? "py-2" : "py-4"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          <div className="flex items-baseline gap-3">
            <Link href="/" className="font-mono text-sm font-semibold tracking-widest">
              WMK
            </Link>
            <span className="hidden font-mono text-xs text-slate sm:inline">
              Mogadishu · Available
            </span>
          </div>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Section navigation">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.split("#")[1];
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-mono text-xs uppercase tracking-widest text-slate transition-colors hover:text-ink",
                    activeSection === sectionId && "text-ink"
                  )}
                  aria-current={activeSection === sectionId ? "true" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/cv"
              className="rounded-md border border-ink px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-paper"
            >
              Download CV
            </Link>
          </nav>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>

        <div className="mt-2 h-px w-full bg-rule">
          <div
            className="h-px bg-audit-green transition-[width] duration-150"
            style={{ width: `${Math.min(progress * 100, 100)}%` }}
          />
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-ink text-paper md:hidden"
        >
          <div className="flex items-center justify-between px-6 py-4">
            <span className="font-mono text-sm tracking-widest">WMK</span>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X aria-hidden />
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-start justify-center gap-6 px-8" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-4xl italic"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/cv" onClick={() => setMenuOpen(false)} className="font-mono text-sm uppercase tracking-widest text-audit-green">
              Download CV
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
