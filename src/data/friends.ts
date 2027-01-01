// Profile ページの一番下に出す、友達のサイト（相互リンク）。
// 1人も書いていない間は、欄ごと表示されません。
//
// 書き方（[ ] の中に、1人分ずつ足していく）：
//   {
//     site: "〇〇のサイト",
//     url: "https://example.com",
//     name: "〇〇",
//     comment: "大学の友達。ゲームを作っている人",
//     icon: "/images/friends/〇〇.jpg",
//   },

export type Friend = {
  name: string; // サイト名
  url: string; // https:// から書く
  comment: string; // 友達の名前（ハンドル名）
  icon?: string; // 正方形の画像。public/images/friends/ に置く。無ければ名前の1文字目が出る
};

// ↓ 友達の情報は、ここの [ ] の中に書く（上の Friend は項目の決まりなので、変えない）
export const friends: Friend[] = [
  {
    name: "トラマト",
    url: "https://toramutton.me",
    comment: "僕がHPを作ることになった元凶",
    icon: "/images/friends/toramutton.png",
  },
];
