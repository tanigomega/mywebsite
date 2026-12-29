"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Work } from "@/data/works";

const linkClass =
  "inline-flex items-center gap-1.5 border-b border-muted transition-colors hover:border-accent hover:text-accent";

// 作品1つ分の行。押すとその場で開く
export default function WorkRow({ work }: { work: Work }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      id={work.slug}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className="group scroll-mt-24 border-b border-line"
    >
      <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 py-6 transition-colors hover:text-accent sm:grid-cols-[80px_1fr_auto_auto] [&::-webkit-details-marker]:hidden">
        <span className="col-start-1 font-mono text-xs text-muted">
          {work.year}
          <span className="sm:hidden"> · {work.categories.join(" / ")}</span>
        </span>
        <h2 className="col-start-1 mt-1 text-xl font-semibold tracking-tight sm:col-start-2 sm:mt-0 sm:text-2xl">
          {work.title}
        </h2>
        <span className="hidden font-mono text-xs text-muted sm:inline">{work.categories.join(" / ")}</span>
        <Plus
          aria-hidden
          strokeWidth={1.5}
          className="col-start-2 row-span-2 row-start-1 h-5 w-5 text-muted transition-transform group-open:rotate-45 sm:col-start-4 sm:row-span-1"
        />
      </summary>

      <div className="max-w-3xl space-y-6 pb-12 pt-2 sm:ml-[104px]">
        {/* 閉じたら動画も止まるように、開いている間だけ出す */}
        {work.youtubeId && open && (
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube-nocookie.com/embed/${work.youtubeId}`}
            title={work.title}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
        {work.image && !work.youtubeId && (
          <div className="relative aspect-video">
            <Image
              src={work.image}
              alt={work.title}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-contain object-left"
            />
          </div>
        )}
        <div className="space-y-3 leading-relaxed">
          {work.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="font-mono text-xs text-muted">{work.tech.join(" / ")}</p>
        {(work.url || work.blog) && (
          <div className="flex flex-wrap gap-6">
            {work.url && (
              <a href={work.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                見てみる
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="h-4 w-4" />
              </a>
            )}
            {work.blog && (
              <Link href={`/blog/${work.blog}`} className={linkClass}>
                制作の話
              </Link>
            )}
          </div>
        )}
        {work.updates && (
          <div className="pt-4 text-sm">
            <h3 className="font-semibold">Updates</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {work.updates.map((item) => (
                <li
                  key={item.date + item.title}
                  className="grid grid-cols-[80px_1fr] items-baseline gap-4 py-3"
                >
                  <span className="font-mono text-xs text-muted">{item.date}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}
