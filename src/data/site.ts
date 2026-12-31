// サイト全体で使う設定。ナビゲーションの並びもここで決めます。

export const siteName = "Keity's homepage";

// 公開サイトのURL。リンクを貼ったときのカードの画像に使います。
// tanigomega-kt.jp が開けるようになったら書き換えてください（開けないURLにすると画像が出ません）
export const siteUrl = "https://tanigomega.vercel.app";

export const profile = {
  name: "Keity",
  sub: "tanigomega",
  // アイコンとTOPの写真。public/images/ に画像を置いて、ここのパスを書き換えてください
  icon: "/images/icon-torii.jpg", // kikonai.jpg の鳥居部分を正方形に切り抜いたもの
  // TOPの写真は管理画面で選べます。1枚も選んでいないときはこの写真を出します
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
  { href: "/blog", label: "Blog", sub: "記事" },
];

export const getNav = (href: string): NavItem =>
  navItems.find((n) => n.href === href) ?? { href, label: "", sub: "" };

