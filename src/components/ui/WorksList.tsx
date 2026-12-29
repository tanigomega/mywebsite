"use client";

import { Fragment, useEffect, useState } from "react";
import { workCategoryGroups, type Work, type WorkCategory } from "@/data/works";
import WorkRow from "./WorkRow";

// WORKS 一覧：カテゴリで絞り込みできるリスト。1行を押すとその場で開く
export default function WorksList({ works }: { works: Work[] }) {
  const [filter, setFilter] = useState<WorkCategory | "All">("All");
  const shown = filter === "All" ? works : works.filter((w) => w.categories.includes(filter));

  // /works#slug で来たとき（トップの Pickup など）は、その作品を開いて見せる
  useEffect(() => {
    const openFromHash = () => {
      const row = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (!(row instanceof HTMLDetailsElement)) return;
      row.open = true;
      row.scrollIntoView();
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const tab = (t: WorkCategory | "All") => (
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
  );

  return (
    <>
      <div role="group" aria-label="カテゴリで絞り込む" className="flex flex-wrap items-center gap-2 font-mono text-xs">
        {tab("All")}
        {workCategoryGroups.map((group) => (
          <Fragment key={group[0]}>
            <span aria-hidden className="px-1 text-muted">
              /
            </span>
            {group.map(tab)}
          </Fragment>
        ))}
      </div>
      <div className="mt-8 border-t border-line">
        {shown.map((w) => (
          <WorkRow key={w.slug} work={w} />
        ))}
      </div>
      {shown.length === 0 && <p className="mt-6 text-sm text-muted">まだ作品がありません。</p>}
    </>
  );
}
