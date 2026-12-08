// サイト全体で使う設定。ナビゲーションの並びもここで決めます。

export const siteName = "Keity's homepage";

export type NavItem = {
  href: string;
  label: string; // 英語の見出し
  sub: string; // ひらがなの小見出し
  color: "pink" | "aqua" | "sun" | "lilac";
};

export const navItems: NavItem[] = [
  { href: "/news", label: "NEWS", sub: "おしらせ", color: "pink" },
  { href: "/about", label: "ABOUT", sub: "じこしょうかい", color: "aqua" },
  { href: "/works", label: "WORKS", sub: "さくひん", color: "sun" },
  { href: "/music", label: "MUSIC", sub: "おんがく", color: "lilac" },
  { href: "/movie", label: "MOVIE", sub: "どうが", color: "pink" },
  { href: "/links", label: "LINKS", sub: "リンク", color: "aqua" },
];
