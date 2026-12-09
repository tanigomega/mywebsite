import type { Metadata } from "next";
import { DM_Mono, Plus_Jakarta_Sans, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";
import { siteName } from "@/data/site";

// 英字用（本文・見出し）
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

// 等幅（日付や小さなラベル）
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

// 日本語用。英字は上のフォント、日本語はこのフォントで表示する
const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  preload: false, // 日本語フォントは大きいので、使う文字の分だけ後から読み込む
});

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: "Keity（tanigomega）の個人サイト",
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
        className={`${jakarta.variable} ${dmMono.variable} ${zenKaku.variable} min-h-screen font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
