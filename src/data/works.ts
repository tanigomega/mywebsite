// 作品一覧（映像などもここにまとめます）。slug は URL の目印（/works#slug）になります。
// 新しいものを上に追加してください。

// カテゴリ。書いた順にボタンが並び、[ ] のかたまりごとに前に「/」が入ります
export const workCategoryGroups = [
  ["Personal", "Circles"],
  ["Web", "Game", "3DCG", "Movie", "Others"],
] as const;
export type WorkCategory = (typeof workCategoryGroups)[number][number];

export type Work = {
  slug: string;
  title: string;
  categories: WorkCategory[]; // いくつでも付けられます。例: ["Circles", "Game"]
  year: string;
  summary: string; // トップの Pickup に出る短い説明
  body: string[]; // 開いたときに出る説明（段落ごと）
  tech: string[];
  url?: string; // 公開先やリポジトリ
  youtubeId?: string; // 例: https://www.youtube.com/watch?v=XXXX の XXXX。入れると開いた中で再生できます
  image?: string; // 画像。public/images/works/ に置いて "/images/works/〇〇.jpg" と書く（youtubeId があるときは動画を優先）
  blog?: string; // 制作の話を書いたブログ記事の slug。入れると記事へのリンクが出ます
  updates?: { date: string; title: string }[]; // 更新履歴。新しいものを上に追加。入れると開いた中の下に出ます
};

export const works: Work[] = [
  {
    slug: "personal-website",
    title: "Personal Website",
    categories: ["Personal", "Web"],
    year: "2026",
    summary: "Next.js と Tailwind CSS で作った個人サイト。このサイトです。",
    body: [
      "自分の活動をまとめるための個人サイトです。",
      "Next.js（App Router）と Tailwind CSS で作っています。",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    updates: [
      { date: "2026.12", title: "Homepage Ver.1.0.0 公開" },
    ],
  },
];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
