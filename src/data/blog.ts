// ブログ記事。新しいものを上に追加してください。
// slug は URL（/blog/[slug]）になるので、英数字とハイフンだけにしてください。

export type Post = {
  slug: string;
  date: string; // YYYY-MM-DD
  title: string;
  tags: string[];
  body: string[]; // 段落ごとに1要素
};

export const posts: Post[] = [
  {
    slug: "hello",
    date: "2026-12-09",
    title: "（サンプル）ブログはじめました",
    tags: ["日記"],
    body: [
      "これはサンプルの記事です。src/data/blog.ts を編集して差し替えてください。",
      "段落ごとに配列の要素を分けて書きます。",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
