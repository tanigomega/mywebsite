// About ページの一番下に出すリンク。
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
    handle: "@tanigomega",
    url: "https://x.com/tanigomega", // TODO: X のURLを入れる
    description: "日々のつぶやき",
  },
  {
    name: "note",
    handle: "@tanigomega",
    url: "https://note.com/tanigomega", // TODO: note のURLを入れる
    description: "日々のつぶやき",
  },
  {
    name: "YouTube",
    handle: "",
url: "https://www.youtube.com/@keity_n", // TODO: YouTube のURLを入れる
    description: "",
  },
];

export const visibleLinks = links.filter((l) => l.url !== "");
