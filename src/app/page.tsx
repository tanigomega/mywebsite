import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { navItems } from "@/data/site";
import { news } from "@/data/news";
import { works } from "@/data/works";
import { visibleLinks } from "@/data/links";
import NewsList from "@/components/ui/NewsList";
import { colorClasses } from "@/components/ui/colors";

// TOPのバナーに並べるセクション（NEWS はすぐ下に一覧があるので除く）
const banners = navItems.filter((item) => item.href !== "/news");

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* メインビジュアル。画像ができたらここを差し替えます */}
      <section className="relative mt-6 overflow-hidden rounded-[2.5rem] border-4 border-white bg-gradient-to-br from-pink-soft via-sun-soft to-aqua-soft shadow-[0_12px_0_0_var(--color-pink-soft)] sm:mt-10">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="animate-float absolute -left-10 top-10 h-44 w-44 rounded-full bg-pink/30" />
          <div className="animate-float absolute right-8 top-6 h-28 w-28 rounded-full bg-aqua/30 [animation-delay:-2s]" />
          <div className="animate-float absolute bottom-8 left-1/3 h-20 w-20 rounded-full bg-sun/50 [animation-delay:-4s]" />
          <div className="animate-float absolute -bottom-12 right-1/4 h-52 w-52 rounded-full bg-lilac/25 [animation-delay:-1s]" />
        </div>
        <div className="relative flex min-h-[420px] flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[520px]">
          <p className="rounded-full bg-white px-4 py-1 text-xs font-bold tracking-widest text-pink">
            WELCOME!
          </p>
          <h1 className="mt-5 text-5xl font-black leading-tight tracking-wide sm:text-7xl">
            <span className="text-pink">K</span>
            <span className="text-aqua">e</span>
            <span className="text-sun">i</span>
            <span className="text-lilac">t</span>
            <span className="text-pink">y</span>
            <span className="block text-3xl sm:text-5xl">&apos;s homepage</span>
          </h1>
          <p className="mt-6 max-w-md font-bold text-ink-soft">
            つくったもの、つくっているもの。
            <br />
            Keity の活動をまとめています。
          </p>
        </div>
      </section>

      {/* NEWS */}
      <section className="mt-16 rounded-[2rem] bg-paper p-6 shadow-sm sm:p-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-black tracking-widest">
            NEWS<span className="ml-3 text-sm text-pink">おしらせ</span>
          </h2>
          <Link
            href="/news"
            className="flex items-center gap-1 text-sm font-bold text-pink hover:underline"
          >
            一覧へ <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <NewsList items={news.slice(0, 3)} />
      </section>

      {/* 各ページへのバナー */}
      <section className="mt-16">
        <h2 className="sr-only">コンテンツ</h2>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {banners.map((item) => {
            const c = colorClasses[item.color];
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group relative flex h-36 flex-col justify-center overflow-hidden rounded-[2rem] border-4 border-white ${c.soft} px-8 shadow-sm transition-transform hover:-translate-y-1`}
                >
                  <div
                    aria-hidden
                    className={`absolute -right-6 -top-6 h-28 w-28 rounded-full ${c.bg} opacity-40 transition-transform group-hover:scale-110`}
                  />
                  <span className="relative text-3xl font-black tracking-widest">
                    {item.label}
                  </span>
                  <span className={`relative mt-1 text-sm font-bold ${c.text}`}>{item.sub}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* WORKS ピックアップ */}
      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-black tracking-widest">
            PICK UP<span className="ml-3 text-sm text-sun-deep">ピックアップ</span>
          </h2>
          <Link
            href="/works"
            className="flex items-center gap-1 text-sm font-bold text-pink hover:underline"
          >
            WORKS へ <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {works.slice(0, 3).map((w) => (
            <li key={w.slug}>
              <Link
                href={`/works/${w.slug}`}
                className="block h-full rounded-[1.5rem] bg-paper p-6 shadow-sm transition-transform hover:-translate-y-1"
              >
                <span className="text-xs font-bold text-aqua">{w.category}</span>
                <h3 className="mt-1 text-lg font-black">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{w.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {visibleLinks.length > 0 && (
        <section className="mt-16 text-center">
          <h2 className="text-2xl font-black tracking-widest">
            FOLLOW ME<span className="ml-3 text-sm text-aqua">フォローしてね</span>
          </h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {visibleLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full bg-ink px-6 py-2.5 font-bold text-white transition-colors hover:bg-pink"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
