"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import Section from "./Section";
import { site, type Project } from "@/lib/site.config";

function slug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.href
      ? { href: project.href, label: project.linkLabel ?? "Source", external: true }
      : null,
    project.demoHref ? { href: project.demoHref, label: "Live demo", external: true } : null,
    project.videoHref ? { href: project.videoHref, label: "Watch walkthrough", external: false } : null,
  ].filter(Boolean) as { href: string; label: string; external: boolean }[];

  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target={l.external ? "_blank" : undefined}
            rel={l.external ? "noreferrer" : undefined}
            className="link-rule inline-flex items-center gap-1 text-sm font-medium"
          >
            {l.label}
            <ArrowUpRight aria-hidden="true" weight="bold" className="h-3.5 w-3.5" />
            {l.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProjectRow({
  project,
  index,
  open,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const id = `project-${slug(project.title)}`;

  return (
    <li className="border-t border-rule">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={project.status === "in-progress" ? `${project.title}, in progress` : project.title}
          aria-describedby={`${id}-blurb ${id}-tags`}
          onClick={onToggle}
          className="group grid w-full grid-cols-[2rem_1fr_auto] gap-x-3 py-6 text-left md:grid-cols-12 md:gap-x-8"
        >
          <span aria-hidden="true" className="tabular pt-1.5 font-mono text-xs text-ink-muted md:col-span-1">
            {String(index).padStart(2, "0")}
          </span>
          <span className="md:col-span-6">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-xl font-semibold tracking-[-0.02em] group-hover:text-signal md:text-2xl">
                {project.title}
              </span>
              {project.status === "in-progress" ? (
                <span className="border border-signal px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                  In progress
                </span>
              ) : null}
            </span>
            <span id={`${id}-blurb`} className="mt-2 block max-w-xl text-pretty text-sm leading-relaxed text-ink-muted md:text-base">
              {project.blurb}
            </span>
          </span>
          <span id={`${id}-tags`} className="col-start-2 mt-3 block font-mono text-xs leading-relaxed text-ink-muted md:col-span-4 md:col-start-auto md:mt-0 md:pt-1.5">
            <span className="block">{project.tags.join(" / ")}</span>
            {project.context ? <span className="mt-1.5 block text-ink-soft">{project.context}</span> : null}
          </span>
          <span className="col-start-3 row-start-1 flex justify-end pt-1 md:col-span-1 md:col-start-12">
            <span
              className={`grid h-8 w-8 place-items-center border transition-colors group-hover:border-ink ${
                open ? "border-ink bg-ink text-paper" : "border-rule"
              }`}
            >
              <Plus
                aria-hidden="true"
                weight="bold"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-45" : ""}`}
              />
            </span>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={id}
            key="panel"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-10 pl-11 md:grid-cols-12 md:gap-x-8 md:pl-0">
              <div className="md:col-span-6 md:col-start-2">
                {project.highlights?.length ? (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft marker:text-ink-faint md:text-[15px]">
                    {project.highlights.map((h) => (
                      <li key={h} className="text-pretty pl-1">
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="md:col-span-4">
                <ProjectLinks project={project} />
              </div>
              {project.image ? (
                <figure className="md:col-span-10 md:col-start-2">
                  {/* Capped at the screenshot's own width so its UI text never gets upscaled. */}
                  <div className="border border-rule-strong bg-[#0d0c0a] p-1.5" style={{ maxWidth: project.image.width + 14 }}>
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes={`(min-width: 1024px) ${project.image.width}px, 100vw`}
                      className="h-auto w-full"
                    />
                  </div>
                  {project.image.caption ? (
                    <figcaption className="mt-3 font-mono text-xs text-ink-muted">{project.image.caption}</figcaption>
                  ) : null}
                </figure>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

export default function Work() {
  const [open, setOpen] = useState<Set<string>>(() => new Set(["TrellisLLM"]));

  function toggle(title: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  }

  return (
    <Section
      id="projects"
      label="Projects"
      title="Side projects, each with public code or a live demo."
    >
      <ul className="border-b border-rule">
        {site.projects.map((p, i) => (
          <ProjectRow
            key={p.title}
            project={p}
            index={i + 1}
            open={open.has(p.title)}
            onToggle={() => toggle(p.title)}
          />
        ))}
      </ul>
    </Section>
  );
}
