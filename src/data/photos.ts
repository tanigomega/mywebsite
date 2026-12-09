// 写真一覧。public/images/ に画像を置いて、新しいものを上に追加してください。

export type Photo = {
  src: string; // 例: "/images/shimanto.jpg"
  title: string;
  date: string; // YYYY-MM-DD
  place?: string;
};

export const photos: Photo[] = [
  {
    src: "/images/shimanto.jpg",
    title: "桂浜",
    date: "2026-01-12",
    place: "高知県",
  },
];
