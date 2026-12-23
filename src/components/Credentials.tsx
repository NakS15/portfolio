import Section from "./Section";
import { site } from "@/lib/site.config";

const credly = site.socials.find((s) => s.key === "credly");

export default function Credentials() {
  return (
    <Section
      id="credentials"
      number="05"
      label="Credentials"
      title="Certifications and education."
      aside={
        credly ? (
          <a href={credly.href} target="_blank" rel="noreferrer" className="link-rule text-sm font-medium">
            Verify on Credly ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null
      }
    >
      <div className="grid gap-12 md:grid-cols-12 md:gap-x-8">
        <ul className="border-b border-rule md:col-span-9 md:col-start-4">
          {site.certs.map((cert) => (
            <li key={cert.title} className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
              <span className="font-medium">{cert.title}</span>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted sm:pt-1">{cert.issuer}</span>
            </li>
          ))}
          <li className="grid gap-1 border-t border-rule-strong py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
            <span>
              <span className="font-medium">{site.education.degree}</span>
              <span className="block text-sm text-ink-muted">
                {site.education.school} · {site.education.note}
              </span>
            </span>
            <span className="tabular font-mono text-xs uppercase tracking-[0.12em] text-ink-muted sm:pt-1">
              {site.education.year}
            </span>
          </li>
        </ul>
      </div>
    </Section>
  );
}
