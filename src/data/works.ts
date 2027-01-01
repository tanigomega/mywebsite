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
  summary: string; // 短い説明。トップの Pickup と Works の一覧に出ます
  body: string[]; // 開いたときに出る説明（段落ごと）
  tech: string[];
  url?: string; // 公開先やリポジトリ
  urlLabel?: string; // url のリンクに出す文字。例: "GitHub"。書かなければ「リンク」と出ます
  youtubeId?: string; // 例: https://www.youtube.com/watch?v=XXXX の XXXX。入れると開いた中で再生できます
  image?: string; // 画像。public/images/works/ に置いて "/images/works/〇〇.jpg" と書く（youtubeId があるときは動画を優先）
  posts?: string[]; // Xのポストの埋め込み。ポストのURLを書く（いくつでも）。例: ["https://x.com/tanigomega/status/123"]
  blog?: string; // 制作の話を書いたブログ記事の slug。入れると記事へのリンクが出ます
  updates?: { date: string; title: string }[]; // 更新履歴。新しいものを上に追加。入れると開いた中の下に出ます
};

export const works: Work[] = [
  {
    slug: "MIKUEC2026",
    title: "MIKUEC2026制作レポ",
    categories: ["Circles", "3DCG", "Movie", "Others"],
    year: "2026.12",
    summary: "VLLでのライブの制作レポ",
    body: [
      "MIKUEC2026では",
      "「アクセラレイト」の映像制作と「Ours」の照明制作を担当いたしました！",
      "映像はAviutl2とBlender,ライブ照明はDaslight5を用いて制作しました",
      "最高のスタートと最高のトリを飾れたかなと思います！",
      "めっちゃ楽しかった！ご来場ありがとうございました！",
    ],
    posts:["https://x.com/tanigomega/status/2132062827053793583?EC=BI8HXkpb5Zay88eX4VU&s=20"],
    tech: ["Aviutl2", "Blender","Daslight5"],
  },
  {
    slug: "personal-website",
    title: "このウェブサイト",
    categories: ["Personal", "Web"],
    year: "2026.12",
    summary: "Next.js で作った個人サイト。このサイトのことです。",
    body: [
      "自分の活動をまとめる用、いわゆるポートフォリオにするために作った個人サイトです。",
      "Next.jsで作りました。基本AI（Claude）に壁打ちしながら作っています。",
    ],
    tech: ["Next.js", "TypeScript"],
    url:"https://github.com/tanigomega/mywebsite",
    urlLabel:"GitHub",
        updates: [
      { date: "2027.01.01", title: "Homepage Ver.1.1.0 相互リンクしている友達のサイトを紹介する欄を追加" },
      { date: "2027.01.01", title: "Homepage Ver.1.0.1 軽微な修正、Xにリンクを貼ったときのカードに対応" },
      { date: "2026.12.31", title: "Homepage Ver.1.0.0 サイトを公開" },
    ],
  },
];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
