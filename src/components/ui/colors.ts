import type { NavItem } from "@/data/site";

// Tailwind はクラス名を文字列で見つけるので、色ごとのクラスをここにまとめて書きます
export const colorClasses: Record<
  NavItem["color"],
  { text: string; bg: string; onBg: string; soft: string; hoverSoft: string; border: string }
> = {
  pink: {
    text: "text-pink",
    bg: "bg-pink",
    onBg: "text-white",
    soft: "bg-pink-soft",
    hoverSoft: "hover:bg-pink-soft",
    border: "border-pink",
  },
  aqua: {
    text: "text-aqua",
    bg: "bg-aqua",
    onBg: "text-white",
    soft: "bg-aqua-soft",
    hoverSoft: "hover:bg-aqua-soft",
    border: "border-aqua",
  },
  sun: {
    text: "text-sun-deep",
    bg: "bg-sun",
    onBg: "text-ink", // 黄色の上は白だと読みにくいので濃い色
    soft: "bg-sun-soft",
    hoverSoft: "hover:bg-sun-soft",
    border: "border-sun",
  },
  lilac: {
    text: "text-lilac",
    bg: "bg-lilac",
    onBg: "text-white",
    soft: "bg-lilac-soft",
    hoverSoft: "hover:bg-lilac-soft",
    border: "border-lilac",
  },
};

export const newsCategoryColor = {
  INFO: "bg-aqua",
  WORKS: "bg-sun",
  MUSIC: "bg-lilac",
  MOVIE: "bg-pink",
} as const;
