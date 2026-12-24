"use client";

import { Fragment, useState } from "react";
import { site } from "@/lib/site.config";

const current = site.experience[0];
const previous = site.experience[1];
const resume = site.resumes[0];

const facts = [
  { term: "Now", detail: `${current.role}, ${current.company}`, sub: `Since ${current.period.split(" - ")[0]} · ${current.location}` },
  { term: "Before", detail: `${previous.role}, ${previous.company}`, sub: "2022-2025 · HDFC Bank, AT&T, Horizon BCBS" },
  { term: "Works in", detail: "Java, TypeScript, Python", sub: "Quarkus, Spring Boot, Node.js, FastAPI" },
  { term: "Certified", detail: "AWS Developer Associate", sub: "Plus AWS, Google Cloud and Azure foundational certs" },
];

type Term = (typeof site.headlineTerms)[number];

function InteractiveHeadline({ active, onActive }: { active: Term | null; onActive: (t: Term | null) => void }) {
  const terms = site.headlineTerms;
  const pattern = new RegExp(`(${terms.map((t) => t.term).join("|")})`);
  const parts = site.headline.split(pattern);

  return (
    <p
      className="max-w-2xl text-balance text-2xl font-medium leading-[1.2] tracking-[-0.02em] md:text-[2rem]"
      onMouseLeave={() => onActive(null)}
    >
      {parts.map((part, i) => {
        const term = terms.find((t) => t.term === part);
        // Punctuation right after a phrase is rendered with it, so a line never starts with a comma.
        const prev = terms.some((t) => t.term === parts[i - 1]) ? part.match(/^[,.;:]/)?.[0] ?? "" : "";
        if (!term) return <Fragment key={i}>{part.slice(prev.length)}</Fragment>;
        const on = active?.term === term.term;
        const trailing = parts[i + 1]?.match(/^[,.;:]/)?.[0] ?? "";
        return (
          <span key={i} className="whitespace-nowrap">
            <button
              type="button"
              aria-pressed={on}
              aria-describedby="headline-note"
              onMouseEnter={() => onActive(term)}
              onFocus={() => onActive(term)}
              onBlur={() => onActive(null)}
              onClick={() => onActive(on ? null : term)}
              className={`inline cursor-help text-left underline decoration-dotted decoration-2 underline-offset-[0.18em] transition-colors ${
                on ? "text-signal decoration-signal" : "decoration-ink-faint hover:text-signal"
              }`}
            >
              {part}
            </button>
            {trailing}
          </span>
        );
      })}
    </p>
  );
}

export default function Hero() {
  const [active, setActive] = useState<Term | null>(null);

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-container px-5 pb-6 pt-8 md:px-8 md:pb-8 md:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
        <span>{site.location} · UTC+5:30</span>
        <span className="inline-flex items-baseline gap-2 text-ink">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 -translate-y-px rounded-full bg-signal" />
          <span>
            {site.availability}
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Notice ends {site.lastWorkingDay}</span>
          </span>
        </span>
      </div>

      <h1
        id="hero-title"
        className="mt-8 text-[clamp(3rem,7.5vw,6.5rem)] font-semibold leading-[0.9] tracking-tightest md:mt-12"
      >
        {site.name}
      </h1>

      <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-7">
          <InteractiveHeadline active={active} onActive={setActive} />
          <p
            id="headline-note"
            aria-live="polite"
            className="mt-3 min-h-[1.25rem] font-mono text-xs text-ink-muted"
          >
            {active ? (
              <>
                <span className="text-signal">{active.where}</span> · {active.system}: {active.detail}
              </>
            ) : (
              <span className="sr-only">Each underlined phrase shows the system behind it.</span>
            )}
          </p>
          <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-ink-muted md:text-lg">
            {site.subhead}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={resume.href}
              download
              className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 font-medium text-paper transition-colors hover:bg-signal"
            >
              Download résumé <span aria-hidden="true">↓</span>
              <span className="sr-only"> (PDF)</span>
            </a>
            <a href={`mailto:${site.email}`} className="link-rule font-medium">
              {site.email}
            </a>
          </div>
        </div>

        <dl className="border-t border-rule-strong md:col-span-5">
          {facts.map((f) => (
            <div key={f.term} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-rule py-3 sm:grid-cols-[6.5rem_1fr]">
              <dt className="pt-0.5 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">{f.term}</dt>
              <dd>
                <div className="text-sm font-medium">{f.detail}</div>
                <div className="mt-0.5 text-xs text-ink-muted">{f.sub}</div>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ul aria-label="Numbers from production work" className="mt-12 grid grid-cols-2 border-t border-rule-strong md:mt-14 lg:grid-cols-4">
        {site.proof.map((p, i) => {
          const lit = active?.proof.includes(i);
          const dim = active && !lit;
          return (
          <li
            key={p.label}
            className={`relative border-b border-rule py-5 pr-4 transition-opacity duration-300 md:pr-6 lg:border-b-0 ${
              i % 2 === 1 ? "border-l pl-4 md:pl-6" : ""
            } ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${dim ? "opacity-35" : ""}`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-signal transition-transform duration-300 ${lit ? "scale-x-100" : "scale-x-0"}`}
            />
            <div className="tabular text-[2rem] font-semibold leading-none tracking-[-0.04em] md:text-5xl">
              {p.value}
            </div>
            <p className="mt-3 max-w-[16rem] text-[13px] leading-snug text-ink-soft md:text-sm">{p.label}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">{p.source}</p>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
