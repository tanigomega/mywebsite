// LINKS ページとフッターに出すリンク。
// url を空にしたものは表示されません。

export type LinkItem = {
  name: string;
  handle: string;
  url: string;
  description: string;
};

export const links: LinkItem[] = [
  {
    name: "GitHub",
    handle: "@tanigomega",
    url: "https://github.com/tanigomega",
    description: "コードや制作物",
  },
  {
    name: "X",
    handle: "",
    url: "", // TODO: X のURLを入れる
    description: "日々のおしらせ",
  },
  {
    name: "YouTube",
    handle: "",
    url: "", // TODO: YouTube のURLを入れる
    description: "音楽・動画作品",
  },
];

export const visibleLinks = links.filter((l) => l.url !== "");
