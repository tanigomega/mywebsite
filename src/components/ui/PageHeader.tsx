import type { NavItem } from "@/data/site";
import { colorClasses } from "./colors";

// 子ページ上部の見出し（英語の大見出し＋ひらがなの小見出し）
export default function PageHeader({
  label,
  sub,
  color,
}: Pick<NavItem, "label" | "sub" | "color">) {
  const c = colorClasses[color];
  return (
    <header className="relative py-14 text-center sm:py-20">
      <div
        aria-hidden
        className={`absolute left-1/2 top-1/2 -z-10 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full ${c.soft} blur-sm`}
      />
      <h1 className="text-4xl font-black tracking-[0.12em] sm:text-5xl">
        {label}
        <span className={c.text}>.</span>
      </h1>
      <p className={`mt-2 text-sm font-bold tracking-widest ${c.text}`}>{sub}</p>
    </header>
  );
}
