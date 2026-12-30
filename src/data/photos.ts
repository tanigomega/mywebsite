// 写真一覧。public/images/ に画像を置いて、新しいものを上に追加してください。

export type Photo = {
  src: string; // 例: "/images/shimanto.jpg"
  title: string;
  date: string; // YYYY-MM-DD
  place?: string;
  top?: boolean; // true にすると、トップの写真に使う
};

export const photos: Photo[] = [
  {
    src: "/images/shimanto-river.jpg",
    title: "四万十川",
    date: "2025-09-01",
    place: "高知県",
    top: true,
  },
  {
    src: "/images/shimanto.jpg",
    title: "桂浜",
    date: "2025-08-31",
    place: "高知県",
    top: true,
  },
  {
    src: "/images/gotanda.jpg",
    title: "五反田",
    date: "2025-08-27",
    place: "東京都",
    top: true,
  },
];
