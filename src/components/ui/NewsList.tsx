import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { News } from "@/data/news";
import { newsCategoryColor } from "./colors";

export default function NewsList({ items }: { items: News[] }) {
  return (
    <ul className="divide-y-2 divide-dashed divide-pink-soft">
      {items.map((n) => (
        <li key={n.id}>
          <Link
            href={`/news/${n.id}`}
            className="group flex flex-col gap-1 px-2 py-4 transition-colors hover:bg-pink-soft/40 sm:flex-row sm:items-center sm:gap-4"
          >
            <div className="flex items-center gap-3">
              <time dateTime={n.date} className="font-mono text-sm text-ink-soft">
                {n.date.replaceAll("-", ".")}
              </time>
              <span
                className={`w-16 rounded-full ${newsCategoryColor[n.category]} py-0.5 text-center text-[11px] font-bold text-white`}
              >
                {n.category}
              </span>
            </div>
            <span className="flex-1 font-bold group-hover:text-pink">{n.title}</span>
            <ChevronRight
              aria-hidden
              className="hidden h-5 w-5 text-pink transition-transform group-hover:translate-x-1 sm:block"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
