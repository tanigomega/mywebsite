import Link from "next/link";
import { connection } from "next/server";
import { navItems, profile } from "@/data/site";
import { works } from "@/data/works";
import { getHeroPhotos, listAllPhotos } from "@/lib/photo-store";
import { getPosts } from "@/lib/posts";
import Avatar from "@/components/ui/Avatar";
import ContactLink from "@/components/ui/ContactLink";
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
      kind: "PROJECTS",
      href: `/works#${work.slug}`,
      title: work.title,
      meta: `${work.categories.join(" / ")} · ${work.year}`,
      summary: work.summary,
    });
  }
  const post = pickRandom(await getPosts());
  if (post) {
    items.push({
      kind: "BLOG",
      href: post.externalUrl ?? `/blog/${post.slug}`,
      title: post.title,
      meta: dot(post.date),
      summary: post.summary,
      image: post.image,
    });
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

// TOPページ：写真を画面いっぱいに見せて、その上に文字を直接のせる
// PC：左に名前とメニュー、下に Pickup を横並び
// スマホ：名前とメニュー → 写真 → Pickup の順に縦に並べる
export default async function Home() {
  // トップの写真（管理画面で選んだもの。選んでいなければ photos.ts で top: true のもの）
  const [heroPhotos, pickup] = await Promise.all([getHeroPhotos(), getPickup()]);

  return (
    <div data-page="top" className="relative">
      {/* 写真と詳細を同じタイミングで切り替える */}
      <HeroProvider photos={heroPhotos}>
        {/* 背景の写真（画面に固定）。文字がのる側だけ、なだらかに白くする */}
        <div className="fixed inset-0 z-0">
          <HeroSlideshow />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-canvas/65 to-transparent to-45% lg:bg-gradient-to-r lg:from-canvas/80 lg:to-transparent lg:to-55%"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-canvas/90 via-canvas/75 to-transparent lg:h-2/5 lg:via-canvas/65"
          />
        </div>

        <div className="relative z-10 flex min-h-svh flex-col px-6 pb-6 pt-10 lg:px-16 lg:pt-14">
          <header>
            <div className="flex items-center gap-5 lg:gap-7">
              <Avatar size={80} priority />
              <div>
                <h1 className="text-5xl font-semibold leading-none tracking-tight lg:text-7xl">
                  {profile.name}
                </h1>
                <p className="mt-2 font-mono text-xs text-fg/75 lg:mt-3 lg:text-sm">{profile.sub}</p>
              </div>
            </div>

            <nav aria-label="メインメニュー" className="mt-8 lg:mt-12">
              <ul className="flex flex-wrap justify-between gap-x-3 sm:justify-start sm:gap-x-8 lg:flex-col">
                {navItems.map((item) => (
                  <li key={item.href}>
                    {/* カーソルを載せると、日本語の補足が横に出る */}
                    <Link
                      href={item.href}
                      className="group inline-flex items-baseline gap-3 py-1.5 font-semibold transition-colors hover:text-accent focus-visible:text-accent lg:text-[2rem]/9"
                    >
                      {item.label}
                      <span className="hidden -translate-x-1 text-sm font-normal text-fg/75 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 lg:inline">
                        {item.sub}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          {/* 写真を見せるための余白。右下に、今出ている写真の詳細を出す */}
          <div className="flex min-h-[38svh] flex-1 items-end justify-end pb-8 lg:min-h-24">
            <HeroCaption className="text-right" />
          </div>

          <main>
            <h2 className="mb-3 text-sm font-semibold">Pickup</h2>
            <PickupList items={pickup} />
          </main>

          <footer className="mt-8 flex items-center justify-between gap-4 font-mono text-[11px] text-fg/75">
            <p>© {new Date().getFullYear()} keity</p>
            <ContactLink />
            <Link href="/admin" className="transition-colors hover:text-accent">
              admin
            </Link>
          </footer>
        </div>
      </HeroProvider>
    </div>
  );
}
