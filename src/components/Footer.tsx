import { site } from "@/lib/site.config";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-container px-5 pb-10 md:px-8">
      <div className="flex flex-col gap-3 border-t border-rule-strong pt-5 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind.
        </p>
        <div className="flex gap-5">
          <a href="https://github.com/NakS15/portfolio" target="_blank" rel="noreferrer" className="link-rule">
            Site source
          </a>
          <a href="#main" className="link-rule">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
