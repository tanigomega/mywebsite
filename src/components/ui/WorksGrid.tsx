"use client";

import { useState } from "react";
import { workCategories, type Work, type WorkCategory } from "@/data/works";
import WorkCard from "./WorkCard";

// WORKS 一覧：カテゴリで絞り込みできるグリッド
export default function WorksGrid({ works }: { works: Work[] }) {
  const [filter, setFilter] = useState<WorkCategory | "All">("All");
  const shown = filter === "All" ? works : works.filter((w) => w.category === filter);
  // 作品が1つもないカテゴリはボタンを出さない
  const tabs = ["All", ...workCategories.filter((c) => works.some((w) => w.category === c))] as const;

  return (
    <>
      <div role="group" aria-label="カテゴリで絞り込む" className="flex flex-wrap gap-2 font-mono text-xs">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            aria-pressed={filter === t}
            className={`rounded border px-3 py-1.5 transition-colors ${
              filter === t
                ? "border-accent bg-accent/10 text-accent"
                : "border-line text-muted hover:border-muted hover:text-fg"
            }`}
          >
            {t.toLowerCase()}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((w, i) => (
          <li key={w.slug}>
            <WorkCard work={w} index={i} />
          </li>
        ))}
      </ul>
    </>
  );
}
