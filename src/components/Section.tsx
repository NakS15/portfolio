import type { ReactNode } from "react";
import DecodeText from "./DecodeText";

export default function Section({
  id,
  number,
  label,
  title,
  aside,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-container px-5 py-14 md:px-8 md:py-20">
      <div className="grid gap-y-4 border-t border-rule-strong pt-4 md:grid-cols-12 md:gap-x-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted md:col-span-3">
          <span className="text-signal">{number}</span> / <DecodeText text={label} />
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4 md:col-span-9">
          <h2
            id={`${id}-title`}
            className="max-w-2xl text-balance text-2xl font-semibold leading-[1.15] tracking-[-0.025em] md:text-[2rem]"
          >
            {title}
          </h2>
          {aside}
        </div>
      </div>
      <div className="mt-8 md:mt-12">{children}</div>
    </section>
  );
}
