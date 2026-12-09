import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { visibleLinks } from "@/data/links";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Links" };

export default function LinksPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/links")} />
      <ul className="mt-12 border-t border-line">
        {visibleLinks.map((l) => (
          <li key={l.name} className="border-b border-line">
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid items-center gap-1 py-6 sm:grid-cols-[200px_1fr_auto] sm:gap-6"
            >
              <span className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                {l.name}
              </span>
              <span className="text-sm text-muted">
                {l.handle && <span className="mr-4 font-mono">{l.handle}</span>}
                {l.description}
              </span>
              <ArrowUpRight
                aria-hidden
                className="hidden h-5 w-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
