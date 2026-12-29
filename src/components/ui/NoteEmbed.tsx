"use client";

import { useEffect, useRef, useState } from "react";

const NOTE_ORIGIN = "https://note.com";

// note の記事カード。高さは note 側から「height::URL::数字」で送られてくるので、それに合わせる
export default function NoteEmbed({ id }: { id: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(400);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== NOTE_ORIGIN || e.source !== ref.current?.contentWindow) return;
      const [type, , value] = String(e.data).split("::");
      const next = Number.parseInt(value, 10);
      if (type === "height" && next > 0) setHeight(next);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={ref}
      src={`${NOTE_ORIGIN}/embed/notes/${id}`}
      title="note の記事"
      height={height}
      className="block w-full max-w-[494px]"
    />
  );
}
