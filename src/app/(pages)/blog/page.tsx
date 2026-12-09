import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { posts } from "@/data/blog";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/blog")} />
      <ul className="mt-12 border-t border-line">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/blog/${p.slug}`}
              className="group grid gap-2 py-7 sm:grid-cols-[110px_1fr_auto] sm:gap-6"
            >
              <time dateTime={p.date} className="font-mono text-xs leading-7 text-muted">
                {p.date.replaceAll("-", ".")}
              </time>
              <div>
                <h2 className="text-xl font-semibold transition-colors group-hover:text-accent">
                  {p.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{p.body[0]}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="font-mono text-[11px] text-accent">
                      #{t}
                    </li>
                  ))}
                </ul>
              </div>
              <ArrowUpRight
                aria-hidden
                className="hidden h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
