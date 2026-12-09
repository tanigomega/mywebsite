import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { News } from "@/data/news";

export default function NewsList({ items }: { items: News[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((n) => (
        <li key={n.id} className="border-b border-line">
          <Link
            href={`/news/${n.id}`}
            className="group grid gap-1 py-5 sm:grid-cols-[110px_80px_1fr_auto] sm:items-center sm:gap-6"
          >
            <time dateTime={n.date} className="font-mono text-xs text-muted">
              {n.date.replaceAll("-", ".")}
            </time>
            <span className="font-mono text-[11px] tracking-widest text-accent">
              {n.category}
            </span>
            <span className="transition-colors group-hover:text-accent">{n.title}</span>
            <ArrowUpRight
              aria-hidden
              className="hidden h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
