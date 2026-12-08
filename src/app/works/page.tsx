import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { works } from "@/data/works";

export const metadata: Metadata = { title: "WORKS" };

// カードの上の色帯をローテーション
const accents = ["bg-sun", "bg-aqua", "bg-pink", "bg-lilac"];

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <PageHeader label="WORKS" sub="さくひん" color="sun" />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((w, i) => (
          <li key={w.slug}>
            <Link
              href={`/works/${w.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[2rem] border-4 border-white bg-paper shadow-sm transition-transform hover:-translate-y-1"
            >
              <div
                className={`flex h-32 items-center justify-center ${accents[i % accents.length]} text-4xl font-black text-white/90`}
              >
                {w.title.replace(/（.*?）/, "").slice(0, 1)}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-aqua">{w.category}</span>
                  <span className="font-mono text-ink-soft">{w.year}</span>
                </div>
                <h2 className="mt-1 text-lg font-black group-hover:text-pink">{w.title}</h2>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{w.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {w.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-bold"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
