// おしらせ一覧（TOPページに最新3件が出ます）。新しいものを上に追加してください。
// id は URL（/news/[id]）になるので、英数字とハイフンだけにしてください。

export type News = {
  id: string;
  date: string; // YYYY-MM-DD
  category: "INFO" | "WORKS" | "PHOTOS" | "BLOG";
  title: string;
  body: string[]; // 段落ごとに1要素
};

export const news: News[] = [
  {
    id: "site-renewal",
    date: "2026-12-09",
    category: "INFO",
    title: "サイトをリニューアルしました",
    body: [
      "Keity's homepage をリニューアルしました。",
      "About / Works / Photos / Blog / Links のページがあります。",
    ],
  },
  {
    id: "sample-photos",
    date: "2026-12-01",
    category: "PHOTOS",
    title: "（サンプル）写真を追加しました",
    body: ["これはサンプルのおしらせです。src/data/news.ts を編集して差し替えてください。"],
  },
  {
    id: "sample-works",
    date: "2026-11-20",
    category: "WORKS",
    title: "（サンプル）作品を追加しました",
    body: ["これはサンプルのおしらせです。src/data/news.ts を編集して差し替えてください。"],
  },
];

export function getNews(id: string) {
  return news.find((n) => n.id === id);
}
