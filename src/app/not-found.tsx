import Link from "next/link";
import { site } from "@/lib/site.config";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] max-w-container flex-col justify-center px-5 md:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        <span className="text-signal">404</span> / Not found
      </p>
      <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">
        Nothing lives at this address.
      </h1>
      <p className="mt-5 max-w-lg text-pretty text-ink-muted">
        If you followed an old résumé link, the current one is below. Everything else is on the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <Link href="/" className="bg-ink px-4 py-2.5 font-medium text-paper transition-colors hover:bg-signal">
          ← Home
        </Link>
        <a href={site.resumes[0].href} download className="link-rule font-medium">
          Download résumé
        </a>
        <a href={`mailto:${site.email}`} className="link-rule font-medium">
          {site.email}
        </a>
      </div>
    </main>
  );
}
