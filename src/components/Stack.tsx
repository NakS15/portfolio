import Section from "./Section";
import { site } from "@/lib/site.config";

export default function Stack() {
  return (
    <Section id="stack" number="03" label="Stack" title="What I work with, grouped by layer.">
      <dl className="border-b border-rule">
        {site.stack.map((group) => (
          <div key={group.group} className="grid gap-2 border-t border-rule py-4 md:grid-cols-12 md:gap-x-8">
            <dt className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted md:col-span-3 md:pt-1">
              {group.group}
            </dt>
            <dd className="md:col-span-9">
              <ul className="flex flex-wrap gap-x-2 gap-y-1 text-base leading-relaxed md:text-lg">
                {group.items.map((item, i) => (
                  <li key={item} className="whitespace-nowrap">
                    {item}
                    {i < group.items.length - 1 ? <span aria-hidden="true" className="pl-2 text-ink-faint/60">/</span> : null}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
