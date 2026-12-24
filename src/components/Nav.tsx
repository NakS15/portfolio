"use client";

import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/lib/site.config";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "experience", label: "Experience" },
  { id: "story", label: "Story" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "ask", label: "Ask" },
  { id: "contact", label: "Contact" },
];

/** Tracks which section is under the top third of the viewport. Sections without a nav link (hero, credentials) clear it. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id || null);
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);
  const active = useActiveSection();

  useMotionValueEvent(scrollY, "change", (v) => {
    const next = v > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });
  useMotionValueEvent(scrollYProgress, "change", setProgress);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-paper/95 backdrop-blur-[2px] transition-colors ${
        scrolled ? "border-rule" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-container items-center justify-between gap-6 px-5 md:px-8"
      >
        <a href="#main" className="text-sm font-semibold tracking-tight">
          {site.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={`relative text-sm transition-colors hover:text-ink ${
                  active === l.id ? "text-ink" : "text-ink-soft"
                }`}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-signal transition-transform duration-300 ${
                    active === l.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={site.resumes[0].href}
            download
            className="link-rule font-mono text-xs uppercase tracking-[0.12em] text-ink"
          >
            Résumé ↓<span className="sr-only"> (PDF)</span>
          </a>
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile: a horizontally scrollable row of section links under the bar. */}
      <ul
        aria-label="Sections"
        className="flex justify-between gap-3 overflow-x-auto border-t border-rule px-5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] [scrollbar-width:none] md:hidden"
      >
        {links.map((l) => (
          <li key={l.id} className="shrink-0">
            <a
              href={`#${l.id}`}
              aria-current={active === l.id ? "location" : undefined}
              className={active === l.id ? "text-signal" : "text-ink-muted"}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-signal"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
