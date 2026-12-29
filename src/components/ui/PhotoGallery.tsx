"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/data/photos";

type MonthGroup = { key: string; label: string; photos: Photo[] };

// "2026-01-12" → 月ごと（新しい月が上）にまとめる
function groupByMonth(photos: Photo[]): MonthGroup[] {
  const map = new Map<string, Photo[]>();
  for (const p of [...photos].sort((a, b) => b.date.localeCompare(a.date))) {
    const key = p.date.slice(0, 7);
    map.set(key, [...(map.get(key) ?? []), p]);
  }
  return [...map.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([key, list]) => ({ key, label: key.replace("-", "."), photos: list }));
}

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  const groups = groupByMonth(photos);
  // 拡大表示で前後に移動するときの順番（月の並びどおり）
  const ordered = groups.flatMap((g) => g.photos);

  // 最初は一番新しい月だけ開いておく
  const [openMonths, setOpenMonths] = useState<Set<string>>(
    () => new Set(groups.slice(0, 1).map((g) => g.key)),
  );
  const [current, setCurrent] = useState<number | null>(null);

  const allOpen = openMonths.size === groups.length;
  const toggleMonth = (key: string) =>
    setOpenMonths((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const toggleAll = () =>
    setOpenMonths(allOpen ? new Set() : new Set(groups.map((g) => g.key)));

  return (
    <>
      {groups.length > 1 && (
        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={toggleAll}
            className="font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            {allOpen ? "close all" : "open all"}
          </button>
        </div>
      )}

      <div>
        {groups.map((g) => {
          const open = openMonths.has(g.key);
          const panelId = `photos-${g.key}`;
          return (
            <section key={g.key} className="border-b border-line">
              <h2>
                <button
                  type="button"
                  onClick={() => toggleMonth(g.key)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="group flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                    {g.label}
                  </span>{" "}
                  <span className="font-mono text-xs text-muted">
                    {g.photos.length} {g.photos.length === 1 ? "photo" : "photos"}
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={`ml-auto h-5 w-5 text-muted transition-transform duration-300 group-hover:text-accent ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h2>

              {/* 開閉アニメーション：grid-rows を 0fr ⇔ 1fr で切り替える */}
              <div
                id={panelId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden" inert={!open}>
                  <ul className="grid grid-cols-2 gap-2 pb-6 sm:grid-cols-3 lg:grid-cols-4">
                    {g.photos.map((p) => (
                      <li key={`${p.src}-${p.date}-${p.title}`}>
                        <button
                          type="button"
                          onClick={() => setCurrent(ordered.indexOf(p))}
                          aria-label={`${p.title} を拡大表示`}
                          className="group relative block aspect-square w-full overflow-hidden rounded-md bg-panel"
                        >
                          <Image
                            src={p.src}
                            alt={p.title}
                            fill
                            sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 text-left text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                            {p.title}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {current !== null && (
        <Lightbox
          photos={ordered}
          index={current}
          onChange={setCurrent}
          onClose={() => setCurrent(null)}
        />
      )}
    </>
  );
}

// 拡大表示。← → で前後、Esc か背景クリックで閉じる
function Lightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const photo = photos[index];
  const hasPrev = index > 0;
  const hasNext = index < photos.length - 1;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onChange(index - 1);
      if (e.key === "ArrowRight" && hasNext) onChange(index + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, hasPrev, hasNext, onChange, onClose]);

  // 開いている間は後ろのページをスクロールさせない
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <div
      role="dialog"
      data-photo-viewer
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 text-fg backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 font-mono text-xs text-muted">
        <span>
          {index + 1} / {photos.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="rounded p-2 text-fg hover:text-accent"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
        <Image
          key={index}
          src={photo.src}
          alt={photo.title}
          fill
          sizes="100vw"
          className="object-contain"
        />
        {hasPrev && (
          <button
            type="button"
            onClick={() => onChange(index - 1)}
            aria-label="前の写真"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-fg hover:text-accent"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}
        {hasNext && (
          <button
            type="button"
            onClick={() => onChange(index + 1)}
            aria-label="次の写真"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-fg hover:text-accent"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      <div className="px-5 py-4 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="font-semibold">{photo.title}</p>
        <p className="mt-1 font-mono text-[11px] text-muted">
          {photo.place && `${photo.place} · `}
          {photo.date.replaceAll("-", ".")}
        </p>
      </div>
    </div>
  );
}
