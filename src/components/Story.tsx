import Section from "./Section";

const steps = [
  { when: "2024", where: "HDFC Bank, at IBM", what: "New stack, tight deadline, took over an epic" },
  { when: "2025", where: "Bestseller India, at IBM", what: "Developer and architect" },
  { when: "2025-26", where: "BMW, CO2MOS", what: "From a problem statement to production" },
];

export default function Story() {
  return (
    <Section id="story" label="Story" title="What FASTAG taught me.">
      <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
        <ol aria-label="Timeline" className="order-2 border-t border-rule md:order-1 md:col-span-3 md:border-t-0">
          {steps.map((s) => (
            <li key={s.when} className="border-b border-rule py-3 md:border-b-0 md:border-l md:py-0 md:pb-6 md:pl-4">
              <p className="tabular font-mono text-xs text-signal">{s.when}</p>
              <p className="mt-1 text-sm font-medium">{s.where}</p>
              <p className="mt-0.5 text-sm text-ink-muted">{s.what}</p>
            </li>
          ))}
        </ol>

        <div className="order-1 max-w-2xl space-y-5 text-pretty text-[17px] leading-[1.7] text-ink-soft md:order-2 md:col-span-9">
          <p>
            FASTAG was the steepest learning curve of my career. We were moving HDFC Bank&apos;s toll-payment
            backend, used by drivers across the country, off a C# monolith and onto Java microservices. Quarkus
            was still new at the time, and Java was new to me, so a lot of the work was experiment first, decide
            second. We ran Kafka and RabbitMQ against our actual workload before choosing RabbitMQ, and we did
            all of it on a tight deadline. We shipped on time.
          </p>
          <p>
            Partway through, the senior developer I shared an epic with left the team. Until a replacement
            joined, I took over his half as well and delivered the epic.
          </p>
          <p>
            That project changed what I was trusted with. On the next two I was the architect as well as a
            developer. At Bestseller India I decided how the codebase was structured, how the services handled
            the data, and how the demand-forecasting prediction API would work. When I joined BMW, I was handed a
            problem statement for what became the CO2MOS Importer Platform. I designed the architecture end to
            end and took it to production, where people still use it.
          </p>
        </div>
      </div>
    </Section>
  );
}
