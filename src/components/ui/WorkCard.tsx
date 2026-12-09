import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Work } from "@/data/works";

export default function WorkCard({ work, index }: { work: Work; index: number }) {
  return (
    <Link
      href={`/works/${work.slug}`}
      className="group flex h-full flex-col rounded-lg border border-line bg-panel p-6 transition-colors hover:border-accent/50"
    >
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight
          aria-hidden
          className="h-4 w-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
      <p className="mt-10 font-mono text-[11px] tracking-widest text-accent">
        {work.category.toUpperCase()} · {work.year}
      </p>
      <h3 className="mt-2 text-lg font-semibold transition-colors group-hover:text-accent">
        {work.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{work.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {work.tech.map((t) => (
          <li
            key={t}
            className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {t}
          </li>
        ))}
      </ul>
    </Link>
  );
}
