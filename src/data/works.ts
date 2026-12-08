// 作品一覧。slug は URL（/works/[slug]）になります。

export type Work = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string; // 一覧に出る短い説明
  body: string[]; // 個別ページの本文（段落ごと）
  tech: string[];
  url?: string; // 公開先やリポジトリ
};

export const works: Work[] = [
  {
    slug: "personal-website",
    title: "Personal Website",
    category: "Web Development",
    year: "2026",
    summary: "Next.js と Tailwind CSS で作った個人サイト。このサイトです。",
    body: [
      "自分の活動をまとめるための個人サイトです。",
      "Next.js（App Router）と Tailwind CSS で作っています。",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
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
];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
