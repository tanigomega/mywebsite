import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { visibleLinks } from "@/data/links";

export const metadata: Metadata = { title: "LINKS" };

const accents = ["border-pink", "border-aqua", "border-sun", "border-lilac"];

export default function LinksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <PageHeader label="LINKS" sub="リンク" color="aqua" />
      <ul className="space-y-4">
        {visibleLinks.map((l, i) => (
          <li key={l.name}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center gap-5 rounded-[2rem] border-l-8 ${accents[i % accents.length]} bg-paper px-6 py-5 shadow-sm transition-transform hover:-translate-y-0.5`}
            >
              <div className="flex-1">
                <p className="text-xl font-black group-hover:text-pink">
                  {l.name}
                  {l.handle && (
                    <span className="ml-3 font-mono text-sm font-normal text-ink-soft">
                      {l.handle}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-ink-soft">{l.description}</p>
              </div>
              <ExternalLink className="h-5 w-5 text-ink-soft group-hover:text-pink" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
