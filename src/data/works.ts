// 作品一覧（音楽・映像もここにまとめます）。slug は URL（/works/[slug]）になります。
// 新しいものを上に追加してください。

export const workCategories = ["Web", "Game", "3DCG", "Music", "Movie"] as const;
export type WorkCategory = (typeof workCategories)[number];

export type Work = {
  slug: string;
  title: string;
  category: WorkCategory;
  year: string;
  summary: string; // 一覧に出る短い説明
  body: string[]; // 個別ページの本文（段落ごと）
  tech: string[];
  url?: string; // 公開先やリポジトリ
  youtubeId?: string; // 例: https://www.youtube.com/watch?v=XXXX の XXXX。入れると個別ページで再生できます
  updates?: { date: string; title: string }[]; // 更新履歴。新しいものを上に追加。入れると個別ページの下に出ます
};

export const works: Work[] = [
  {
    slug: "personal-website",
    title: "Personal Website",
    category: "Web",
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
  {
    slug: "sample-unity-game",
    title: "（サンプル）Unity ゲーム",
    category: "Game",
    year: "2026",
    summary: "サンプルの作品です。src/data/works.ts を編集して差し替えてください。",
    body: ["ここに作品の説明を書きます。"],
    tech: ["Unity", "C#"],
  },
  {
    slug: "sample-blender",
    title: "（サンプル）3DCG 作品",
    category: "3DCG",
    year: "2025",
    summary: "サンプルの作品です。src/data/works.ts を編集して差し替えてください。",
    body: ["ここに作品の説明を書きます。"],
    tech: ["Blender"],
  },
  {
    slug: "sample-music",
    title: "（サンプル）オリジナル曲",
    category: "Music",
    year: "2026",
    summary: "サンプルの作品です。youtubeId を入れると個別ページで再生できます。",
    body: ["ここに曲の説明を書きます。"],
    tech: ["Synthesizer V Studio 2"],
  },
  {
    slug: "sample-movie",
    title: "（サンプル）動画作品",
    category: "Movie",
    year: "2026",
    summary: "サンプルの作品です。youtubeId を入れると個別ページで再生できます。",
    body: ["ここに動画の説明を書きます。"],
    tech: ["YMM4", "AviUtl"],
  },
];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
