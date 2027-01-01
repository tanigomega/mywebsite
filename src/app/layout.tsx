import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Mono, Noto_Sans_JP, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import { siteName, siteUrl } from "@/data/site";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: "Keity（tanigomega）の個人サイト",
  // リンクを貼ったときのカード。画像は同じフォルダにある
  // X：twitter-image.jpg（正方形）、それ以外：opengraph-image.jpg（横長）
  openGraph: { siteName, type: "website", locale: "ja_JP" },
  twitter: { card: "summary" }, // 左に小さい画像。"summary_large_image" にすると大きい画像になる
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
        {/* アクセス解析（Vercel Web Analytics）。Vercel で公開したサイトでだけ記録される */}
        <Analytics />
      </body>
    </html>
  );
}
