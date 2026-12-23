"use client";

import { useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "@/lib/site.config";
import ThemeToggle from "./ThemeToggle";
import { useToast } from "./Toaster";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#ask", label: "Ask" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const notify = useToast();

  useMotionValueEvent(scrollY, "change", (v) => {
    const next = v > 24;
    setScrolled((prev) => (prev === next ? prev : next));
  });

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
            <li key={l.href}>
              <a href={l.href} className="text-sm text-ink-soft hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={site.resumes[0].href}
            download
            onClick={() => notify("Résumé downloading", site.resumes[0].href.slice(1))}
            className="link-rule font-mono text-xs uppercase tracking-[0.12em] text-ink"
          >
            Résumé ↓<span className="sr-only"> (PDF)</span>
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
