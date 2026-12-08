// MUSIC / MOVIE ページに並べるもの。
// youtubeId を入れると埋め込み再生、url だけなら外部リンクになります。

export type MediaItem = {
  title: string;
  date: string; // YYYY-MM-DD
  description: string;
  tags: string[];
  youtubeId?: string; // 例: https://www.youtube.com/watch?v=XXXX の XXXX
  url?: string;
};

export const music: MediaItem[] = [
  {
    title: "（サンプル）オリジナル曲",
    date: "2026-12-01",
    description: "サンプルです。src/data/media.ts を編集して差し替えてください。",
    tags: ["Synthesizer V Studio 2"],
  },
];

export const movies: MediaItem[] = [
  {
    title: "（サンプル）動画作品",
    date: "2026-11-01",
    description: "サンプルです。src/data/media.ts を編集して差し替えてください。",
    tags: ["YMM4", "AviUtl"],
  },
];
