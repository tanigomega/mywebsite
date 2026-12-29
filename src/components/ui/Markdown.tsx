import type { ComponentProps } from "react";
import ReactMarkdown, { type ExtraProps } from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { getNoteId, noteCodeToUrl } from "@/lib/note";
import NoteEmbed from "./NoteEmbed";

// note の記事URLだけの段落は、記事カードの埋め込みにする
function Paragraph({ node, children }: ComponentProps<"p"> & ExtraProps) {
  const only = node?.children.length === 1 ? node.children[0] : undefined;
  if (only?.type === "element" && only.tagName === "a") {
    const href = String(only.properties.href);
    const text = only.children[0];
    const id = getNoteId(href);
    if (id && text?.type === "text" && text.value === href) return <NoteEmbed id={id} />;
  }
  return <p>{children}</p>;
}

// 外部サイトへのリンクは別タブで開く
function Anchor({ href = "", children }: ComponentProps<"a"> & ExtraProps) {
  const external = /^https?:\/\//.test(href);
  return (
    <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

// 記事の本文。見た目は globals.css の .markdown
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{ p: Paragraph, a: Anchor }}
      >
        {noteCodeToUrl(children)}
      </ReactMarkdown>
    </div>
  );
}
