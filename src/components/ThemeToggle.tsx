"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "@phosphor-icons/react";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

function applyTheme(dark: boolean) {
  const root = document.documentElement;
  // Freeze CSS colour transitions so the new snapshot never captures half-faded colours.
  root.classList.add("theme-switching");
  root.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#11100d" : "#f3f0e8");
}

function releaseTransitions() {
  requestAnimationFrame(() => document.documentElement.classList.remove("theme-switching"));
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next = !dark;
    const doc = document as ViewTransitionDocument;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduce) {
      applyTheme(next);
      setDark(next);
      releaseTransitions();
      return;
    }

    // The wipe grows from the button to the farthest viewport corner.
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = doc.startViewTransition(() => {
      flushSync(() => setDark(next));
      applyTheme(next);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {})
      .finally(releaseTransitions);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className="group relative grid h-8 w-8 place-items-center overflow-hidden border border-rule text-ink-soft transition-colors hover:border-ink hover:text-ink"
    >
      <Sun
        aria-hidden="true"
        weight="bold"
        className={`absolute h-4 w-4 transition-all duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
      />
      <Moon
        aria-hidden="true"
        weight="bold"
        className={`absolute h-4 w-4 transition-all duration-500 ${dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
      />
    </button>
  );
}
