import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { navIndex, navItems, profile } from "@/data/site";
import { news } from "@/data/news";
import { visibleLinks } from "@/data/links";
import Avatar from "@/components/ui/Avatar";
import NewsList from "@/components/ui/NewsList";

// TOPページ：左にサイドバー（アイコン・名前・メニュー）、右に写真とNEWS
export default function Home() {
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[280px_1fr]">
      {/* サイドバー（スマホでは上に表示） */}
      <aside className="flex flex-col border-b border-line px-6 py-10 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-10 lg:py-14">
        <div className="flex items-center gap-5 lg:flex-col lg:items-start">
          <Avatar size={104} priority />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
            <p className="mt-1 font-mono text-xs text-muted">{profile.sub}</p>
          </div>
        </div>

        <nav aria-label="メインメニュー" className="mt-10 lg:mt-16">
          <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-baseline gap-3 border-b border-line py-3"
                >
                  <span className="font-mono text-[11px] text-muted">{navIndex(item.href)}</span>
                  <span className="font-semibold transition-colors group-hover:text-accent">
                    {item.label}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="ml-auto h-3.5 w-3.5 -translate-x-1 text-accent opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 lg:mt-auto">
          {visibleLinks.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs">
              {visibleLinks.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-accent"
                  >
                    {l.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 hidden font-mono text-[11px] text-muted lg:block">
            © {new Date().getFullYear()} keity
          </p>
        </div>
      </aside>

      <main>
        {/* メインの写真 */}
        <section className="relative h-[56vh] min-h-[320px] lg:h-[72vh]">
          <Image
            src={profile.heroImage}
            alt={profile.heroAlt}
            fill
            priority
            sizes="(min-width: 1024px) calc(100vw - 280px), 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/10 to-transparent"
          />
        </section>

        {/* NEWS */}
        <section className="relative -mt-16 px-6 pb-20 lg:px-14">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent">お知らせ</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">News</h2>
            </div>
            <Link
              href="/news"
              className="group flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              all news
              <ArrowRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <NewsList items={news.slice(0, 5)} />
          <p className="mt-16 font-mono text-[11px] text-muted lg:hidden">
            © {new Date().getFullYear()} keity
          </p>
        </section>
      </main>
    </div>
  );
}
