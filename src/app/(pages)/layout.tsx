import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import { HeroBackground } from "@/components/ui/HeroSlideshow";
import { getHeroPhotos } from "@/lib/photo-store";

// TOP以外の子ページ共通：上にヘッダー、下にフッター。
// 背景には、トップで最後に出ていた写真を白く薄めて敷く（子ページでは切り替わらない）
export default async function PagesLayout({ children }: { children: React.ReactNode }) {
  const photos = await getHeroPhotos();

  return (
    <div data-page="sub" className="relative">
      <div aria-hidden className="fixed inset-x-0 top-0 h-lvh">
        <HeroBackground photos={photos} />
        {/* 写真を薄める白い幕。上は薄め、本文のあたりから濃いめ（数字が大きいほど白い） */}
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/75 to-canvas/90 to-60%" />
      </div>
      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
