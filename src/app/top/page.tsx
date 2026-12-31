import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "my homepage",
};

export default function MyHomepage() {
  return (
    <main
      className="min-h-screen p-4"
      style={{ backgroundImage: "url(/images/otaku.jpg)" }}
    >
      <h1 className="my-5 text-3xl font-bold">My homepage</h1>

      <h2 className="my-5 text-2xl font-bold text-[rgb(0,0,225)]">自己紹介</h2>
      <p>
        電気通信大学情報理工学域I類のKeityと申します。出身は新潟県長岡市です。長岡花火の開催場所として有名で毎年見に行っています。おすすめのプログラムは
        <span className="text-[rgb(255,0,0)] underline">フェニックス</span>
        です。ぜひ来てね！
      </p>

      <h3 className="my-4 text-xl font-bold">趣味</h3>
      <ul className="list-disc pl-10">
        <li>
          旅をすること
        </li>
        <li>ゲーム</li>
        <li>推し活</li>
      </ul>

      <h3 className="my-4 text-xl font-bold">将来の夢</h3>
      <p>
        この大学でソフトウェアについて学び、it エンジニアとして働きたいです。また、好きな旅行をたくさんし、日本各地を巡りながら教養を深めていきたいです。
      </p>
      <p className="mt-6">
        <a
          href="https://tanigomega.vercel.app"
          className="text-blue-700 underline"
        >
          詳しい自己紹介はこちら
        </a>
    </p>
    </main>
  );
}