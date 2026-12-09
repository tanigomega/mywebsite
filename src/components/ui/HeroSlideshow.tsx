"use client";

// TOPの写真。2枚以上あれば、数秒ごとにゆっくりフェードで切り替える。
// HeroProvider が「今どの写真か」を持ち、写真（HeroSlideshow）と
// 右下の詳細（HeroCaption）が同じ番号を見て切り替わる。

import Image from "next/image";
import { createContext, use, useEffect, useState, type ReactNode } from "react";
import type { HeroPhoto } from "@/lib/photo-store";

const INTERVAL_MS = 10000; // 1枚を表示する時間

const HeroContext = createContext<{ photos: HeroPhoto[]; current: number }>({
  photos: [],
  current: 0,
});

export function HeroProvider({ photos, children }: { photos: HeroPhoto[]; children: ReactNode }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    // 「視差効果を減らす」設定の人には切り替えない
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % photos.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [photos.length]);

  return <HeroContext value={{ photos, current }}>{children}</HeroContext>;
}

export function HeroSlideshow() {
  const { photos, current } = use(HeroContext);
  return (
    <>
      {photos.map((p, i) => (
        <Image
          key={p.src}
          src={p.src}
          alt={i === current ? p.alt : ""}
          aria-hidden={i !== current}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}

// 今出ている写真のタイトル・場所・撮影日。詳細がない写真では何も出さない
export function HeroCaption({ className = "" }: { className?: string }) {
  const { photos, current } = use(HeroContext);
  const photo = photos[current];
  if (!photo?.title) return null;
  const meta = [photo.place, photo.date?.replaceAll("-", ".")].filter(Boolean).join(" · ");

  return (
    <div
      key={photo.src} // 写真が変わるたびにフェードし直す
      // 背景は透過率70%（色の濃さ30%）
      className={`animate-fade-in bg-canvas/30 px-4 pb-2 pt-2.5 backdrop-blur-md ${className}`}
    >
      <p className="text-sm font-semibold">{photo.title}</p>
      {meta && <p className="mt-0.5 font-mono text-[11px] text-muted">{meta}</p>}
    </div>
  );
}
