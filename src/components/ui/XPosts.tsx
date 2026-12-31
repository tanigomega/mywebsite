"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type XWidgets = {
  createTweet: (
    id: string,
    el: HTMLElement,
    options: Record<string, string | boolean>,
  ) => Promise<HTMLElement | undefined>;
};

declare global {
  interface Window {
    twttr?: { widgets?: XWidgets };
  }
}

// ポスト1つ分。読み込み中や、消されたポストなどで出せないときは、リンクだけを出す
function XPost({ url, ready }: { url: string; ready: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const id = url.match(/\/status\/(\d+)/)?.[1];

  useEffect(() => {
    const box = ref.current;
    const widgets = window.twttr?.widgets;
    if (!ready || !id || !box || !widgets) return;

    // 二重に出ないように、毎回新しい入れ物に入れて、終わったら捨てる
    const target = document.createElement("div");
    box.append(target);
    let active = true;
    widgets
      .createTweet(id, target, { lang: "ja", dnt: true, conversation: "none" })
      .then((el) => {
        if (active) setShown(Boolean(el));
      })
      .catch(() => {});
    return () => {
      active = false;
      target.remove();
    };
  }, [id, ready]);

  return (
    <div>
      <div ref={ref} className="[&_.twitter-tweet]:!my-0 [&_iframe]:!max-w-full" />
      {!shown && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-muted text-sm transition-colors hover:border-accent hover:text-accent"
        >
          Xでポストを見る
        </a>
      )}
    </div>
  );
}

// Xのポストの埋め込み。X公式の部品（widgets.js）を使う
export default function XPosts({ urls }: { urls: string[] }) {
  const [ready, setReady] = useState(false);

  return (
    <div className="space-y-4">
      <Script
        id="x-widgets"
        src="https://platform.twitter.com/widgets.js"
        onReady={() => setReady(true)}
      />
      {urls.map((url) => (
        <XPost key={url} url={url} ready={ready} />
      ))}
    </div>
  );
}
