"use client";

import { useState } from "react";
import { Copy } from "@phosphor-icons/react";
import AnimatedCheck from "./AnimatedCheck";
import { useToast } from "./Toaster";
import Section from "./Section";
import LocalTime from "./LocalTime";
import { site } from "@/lib/site.config";

export default function Connect() {
  const [copied, setCopied] = useState(false);
  const profiles = site.socials.filter((s) => s.key !== "email");
  const notify = useToast();

  function legacyCopy(text: string) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }

  async function copyEmail() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(site.email);
      ok = true;
    } catch {
      ok = legacyCopy(site.email);
    }
    if (!ok) {
      window.location.href = `mailto:${site.email}`;
      return;
    }
    setCopied(true);
    notify("Email copied", site.email);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <Section id="contact" number="06" label="Contact" title="Hiring for backend, full-stack or LLM platform work?">
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-9 md:col-start-4">
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-ink-muted">
            Email is the fastest way to reach me. I&apos;m open to remote and hybrid roles. My last
            working day at BMW is {site.lastWorkingDay}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={`mailto:${site.email}`}
              className="break-all text-[clamp(1.25rem,4.6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] underline decoration-1 underline-offset-[0.14em] hover:text-signal"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 border border-rule px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-soft hover:border-ink hover:text-ink"
            >
              {copied ? <AnimatedCheck className="h-3.5 w-3.5 text-signal" /> : <Copy aria-hidden="true" className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
          </div>

          <div className="mt-14 grid gap-10 border-t border-rule-strong pt-6 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">Résumé (PDF)</h3>
              <ul className="mt-3 space-y-2">
                {site.resumes.map((r) => (
                  <li key={r.href}>
                    <a
                      href={r.href}
                      download
                      onClick={() => notify("Résumé downloading", r.href.slice(1))}
                      className="link-rule font-medium"
                    >
                      Download PDF ↓
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">Elsewhere</h3>
              <ul className="mt-3 space-y-2">
                {profiles.map((s) => (
                  <li key={s.key}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-rule font-medium">
                      {s.label}
                    </a>
                    <span className="ml-2 font-mono text-xs text-ink-faint">{s.handle}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">Where</h3>
              <p className="mt-3 font-medium">{site.location}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                Now <LocalTime /> · UTC+5:30
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
