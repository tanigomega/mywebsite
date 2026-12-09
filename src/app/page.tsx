import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { navItems, profile } from "@/data/site";
import { works } from "@/data/works";
import { posts } from "@/data/blog";
import { getHeroPhotos, listAllPhotos } from "@/lib/photo-store";
import Avatar from "@/components/ui/Avatar";
import { HeroCaption, HeroProvider, HeroSlideshow } from "@/components/ui/HeroSlideshow";
import PickupList, { type PickupItem } from "@/components/ui/PickupList";

const dot = (date: string) => date.replaceAll("-", ".");

// 配列からランダムに1つ（空なら undefined）
const pickRandom = <T,>(list: T[]): T | undefined => list[Math.floor(Math.random() * list.length)];

// Works・Blog・Photos からランダムに1つずつ（まだ無い種類は出さない）。開くたびに変わる
async function getPickup(): Promise<PickupItem[]> {
  await connection(); // ビルド時に1回だけ決めず、アクセスのたびに選び直す
  const items: PickupItem[] = [];
  const work = pickRandom(works);
  if (work) {
    items.push({
      kind: "WORKS",
      href: `/works/${work.slug}`,
      title: work.title,
      meta: `${work.category} / ${work.year}`,
      summary: work.summary,
    });
  }
  const post = pickRandom(posts);
  if (post) {
    items.push({ kind: "BLOG", href: `/blog/${post.slug}`, title: post.title, meta: dot(post.date) });
  }
  const photo = pickRandom(await listAllPhotos());
  if (photo) {
    items.push({
      kind: "PHOTOS",
      href: "/photos",
      title: photo.title,
      meta: dot(photo.date),
      summary: photo.place,
      image: photo.src,
    });
  }
  return items;
}

// TOPページ：写真を画面全体の背景にして、その上に半透明のパネルを重ねる
// PC：左にサイドバー（アイコン・名前・メニュー）、右に Pickup
// スマホ：メニュー → 写真 → Pickup の順に縦に並べる
export default async function Home() {
  // 管理画面で選んだ写真。選んでいなければ site.ts の写真
  const [heroPhotos, pickup] = await Promise.all([getHeroPhotos(), getPickup()]);

  return (
    <div data-page="top" className="lg:grid lg:h-screen lg:grid-cols-[280px_1fr_360px] lg:overflow-hidden">
      {/* 写真と右下の詳細を同じタイミングで切り替える（画面には何も足さない） */}
      <HeroProvider photos={heroPhotos}>
        {/* 背景の写真（画面に固定） */}
        <div className="fixed inset-0 z-0">
          <HeroSlideshow />
          {/* スマホでは下側を暗くして Pickup へつなぐ */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/10 to-transparent lg:hidden"
          />
        </div>

        {/* 左のサイドバー（スマホでは上に表示） */}
        <aside className="relative z-10 flex flex-col border-b border-line bg-canvas/55 px-6 py-10 backdrop-blur-md lg:h-screen lg:overflow-y-auto lg:overscroll-contain lg:border-b-0 lg:border-r lg:px-10 lg:py-14 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">
          <div className="flex items-center gap-5 lg:flex-col lg:items-start">
            <Avatar size={104} priority />
            <div>
              <h1 className="text-4xl font-semibold tracking-normal lg:text-5xl">
                {/* About へのリンク。カーソルを載せると、下線が左から伸びる */}
                <Link
                  href="/about"
                  className="relative inline-block after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {profile.name}
                </Link>
              </h1>
              <p className="mt-1 font-mono text-xs text-muted lg:mt-2 lg:text-sm">{profile.sub}</p>
            </div>
          </div>

          <nav aria-label="メインメニュー" className="mt-10 lg:mt-16">
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    // カーソルを載せると、下の線がシアンで左から伸びる
                    className="group relative flex items-baseline gap-3 border-b border-line py-3 after:absolute after:-bottom-px after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                  >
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

          {/* PCではサイドバーの一番下。スマホではページの一番下に別で出す */}
          <div className="mt-auto hidden lg:block">
            <Link
              href="/admin"
              className="inline-block font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              admin
            </Link>
            <p className="mt-4 font-mono text-[11px] text-muted">© {new Date().getFullYear()} keity</p>
          </div>
        </aside>

        {/* スマホ：メニューと Pickup のあいだに写真を見せる。PCでは真ん中の列。
            右下の角（PCでは画面の下端と右サイドバーの左端）に、今出ている写真の詳細を出す */}
        <div className="relative z-10 h-[45vh] lg:h-auto">
          <HeroCaption className="absolute bottom-0 right-0 max-w-full" />
        </div>

        {/* Pickup。PCでは右のサイドバー（半透明）。スマホでは上側をぼかして写真から背景色へつなぐ */}
        <main className="relative z-10 bg-[linear-gradient(to_bottom,transparent,var(--color-canvas)_5rem)] px-6 pb-20 pt-16 lg:h-screen lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden lg:border-l lg:border-line lg:bg-canvas/55 lg:bg-none lg:px-8 lg:py-14 lg:backdrop-blur-md">
          <div className="mb-6">
            <p className="font-mono text-xs tracking-widest text-accent">おすすめ</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">Pickup</h2>
          </div>
          <PickupList items={pickup} />
          <div className="mt-16 lg:hidden">
            <Link
              href="/admin"
              className="inline-block font-mono text-xs text-muted transition-colors hover:text-accent"
            >
              admin
            </Link>
            <p className="mt-4 font-mono text-[11px] text-muted">© {new Date().getFullYear()} keity</p>
          </div>
        </main>
      </HeroProvider>
    </div>
  );
}
