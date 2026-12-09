// サイト全体で使う設定。ナビゲーションの並びもここで決めます。

export const siteName = "Keity's homepage";

export const profile = {
  name: "keity",
  sub: "tanigomega",
  // アイコンとTOPの写真。public/images/ に画像を置いて、ここのパスを書き換えてください
  icon: "/images/icon-torii.jpg", // kikonai.jpg の鳥居部分を正方形に切り抜いたもの
  heroImage: "/images/shimanto.jpg",
  heroAlt: "桂浜の風景",
};

export type NavItem = {
  href: string;
  label: string; // 英語の見出し
  sub: string; // 日本語の補足
};

// メニューに出すページ
export const navItems: NavItem[] = [
  { href: "/about", label: "About", sub: "プロフィール" },
  { href: "/works", label: "Works", sub: "制作物" },
  { href: "/photos", label: "Photos", sub: "写真" },
  { href: "/blog", label: "Blog", sub: "ブログ" },
  { href: "/links", label: "Links", sub: "リンク" },
];

// メニューには出さないが見出しに使うページ
const otherPages: NavItem[] = [{ href: "/news", label: "News", sub: "お知らせ" }];

export const getNav = (href: string): NavItem =>
  [...navItems, ...otherPages].find((n) => n.href === href) ?? { href, label: "", sub: "" };

// メニュー内の通し番号（"01" など）。メニューにないページは空文字
export const navIndex = (href: string) => {
  const i = navItems.findIndex((n) => n.href === href);
  return i < 0 ? "" : String(i + 1).padStart(2, "0");
};
