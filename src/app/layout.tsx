import type { Metadata } from "next";
import { DM_Mono, Noto_Sans_JP, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { siteName } from "@/data/site";

// 英字用（本文・見出し）。縦長で細身のゴシック
const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
});

// 日本語用。英字は上のフォント、日本語はこのフォントで表示する
const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  preload: false, // 日本語フォントは大きいので、使う文字の分だけ後から読み込む
});

// 等幅（日付や小さなラベル）
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

// 公開サイトのURL。Vercel が自動で入れる値なので、独自ドメインにしたらそちらに変わる
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: "Keity（tanigomega）の個人サイト",
  // X などにリンクを貼ったときのカード。画像は同じフォルダの opengraph-image.jpg
  openGraph: { siteName, type: "website", locale: "ja_JP" },
  twitter: { card: "summary_large_image" },
};

// TOPはサイドバー、子ページはヘッダー付きなので、ここでは共通部分だけ
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${robotoCondensed.variable} ${notoSansJp.variable} ${dmMono.variable} min-h-screen font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
