import Section from "./Section";
import { site } from "@/lib/site.config";

export default function Experience() {
  return (
    <Section id="experience" number="01" label="Experience" title="Since June 2022, at two companies.">
      <ol className="border-b border-rule">
        {site.experience.map((job) => {
          const current = job.period.includes("Present");
          return (
            <li key={job.company} className="grid gap-5 border-t border-rule py-9 md:grid-cols-12 md:gap-x-8 md:py-10">
              <div className="md:col-span-3">
                <p className="tabular font-mono text-sm text-ink">{job.period.replace(" - ", " to ")}</p>
                <p className="mt-1 font-mono text-xs text-ink-muted">{job.location}, India</p>
                {current ? (
                  <p className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-signal">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" /> Current
                  </p>
                ) : null}
              </div>

              <div className="md:col-span-9">
                <h3 className="text-2xl font-semibold tracking-[-0.025em] md:text-3xl">{job.company}</h3>
                <p className="mt-1 text-base text-ink-soft">{job.role}</p>

                <div className="mt-7 space-y-7">
                  {job.projects.map((project) => (
                    <div key={project.name} className="max-w-3xl">
                      <h4 className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <span className="font-semibold">{project.name}</span>
                        {project.note ? <span className="text-sm text-ink-muted">{project.note}</span> : null}
                      </h4>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-soft marker:text-ink-faint">
                        {project.points.map((point) => (
                          <li key={point} className="text-pretty pl-1">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <p className="mt-7 font-mono text-xs leading-relaxed text-ink-muted">
                  <span className="sr-only">Stack: </span>
                  {job.stack.join(" / ")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
