"use client";

// TOPの写真。2枚以上あれば、数秒ごとにゆっくりフェードで切り替える。
// HeroProvider が「今どの写真か」を持ち、写真（HeroSlideshow）と
// 右下の詳細（HeroCaption）が同じ番号を見て切り替わる。
// 子ページの背景（HeroBackground）は、トップで最後に出ていた写真を動かさずに出す。

import Image from "next/image";
import {
  createContext,
  use,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { HeroPhoto } from "@/lib/photo-store";

const INTERVAL_MS = 10000; // 1枚を表示する時間

// トップで最後に出ていた写真を覚えておく（再読み込みしても残り、タブを閉じると忘れる）
const STORAGE_KEY = "hero-photo";
let lastSrc: string | null = null;

function rememberPhoto(src: string) {
  lastSrc = src;
  try {
    sessionStorage.setItem(STORAGE_KEY, src);
  } catch {
    // 保存できない設定のブラウザでは、再読み込みするまでだけ覚えておく
  }
}

function recallPhoto() {
  try {
    lastSrc ??= sessionStorage.getItem(STORAGE_KEY);
  } catch {
    // 読めないときは1枚目を出す
  }
  return lastSrc;
}

const noSubscribe = () => () => {};

const HeroContext = createContext<{ photos: HeroPhoto[]; current: number }>({
  photos: [],
  current: 0,
});

export function HeroProvider({ photos, children }: { photos: HeroPhoto[]; children: ReactNode }) {
  // 子ページから戻ってきたときは、さっきの写真から続ける
  const [current, setCurrent] = useState(() =>
    Math.max(0, photos.findIndex((p) => p.src === lastSrc)),
  );
  const currentSrc = photos[current]?.src;

  useEffect(() => {
    if (currentSrc) rememberPhoto(currentSrc);
  }, [currentSrc]);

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

// 子ページの背景。直接開いたときなど、覚えている写真がなければ1枚目を出す
export function HeroBackground({ photos }: { photos: HeroPhoto[] }) {
  const src = useSyncExternalStore(noSubscribe, recallPhoto, () => null);
  const photo = photos.find((p) => p.src === src) ?? photos[0];
  return (
    <Image
      key={photo.src}
      src={photo.src}
      alt=""
      fill
      loading="eager"
      sizes="100vw"
      className="object-cover"
    />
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
      className={`animate-fade-in text-white [text-shadow:0_0_8px_rgb(10_13_18/0.45),0_1px_2px_rgb(10_13_18/0.5)] ${className}`}
    >
      <p className="text-sm font-semibold">{photo.title}</p>
      {meta && <p className="mt-0.5 font-mono text-[11px]">{meta}</p>}
    </div>
  );
}
