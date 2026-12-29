import { ArrowUpRight } from "lucide-react";
import { visibleLinks } from "@/data/links";

// フッターに出す連絡先。URL は links.ts の X を使う
export default function ContactLink() {
  const x = visibleLinks.find((l) => l.name === "X");
  if (!x) return null;

  return (
    <p className="text-xs">
      Contact:{" "}
      <a
        href={x.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-0.5 border-b border-current text-fg transition-colors hover:text-accent"
      >
        X
        <ArrowUpRight aria-hidden strokeWidth={1.5} className="h-3.5 w-3.5" />
      </a>
    </p>
  );
}
