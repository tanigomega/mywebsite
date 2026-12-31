import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/posts";

// Blog 一覧の四角。note の記事は、直接 note を別タブで開く
export default function PostCard({ post }: { post: Post }) {
  const { externalUrl } = post;
  return (
    <Link
      href={externalUrl ?? `/blog/${post.slug}`}
      {...(externalUrl && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex h-full flex-col border border-line p-6 transition-colors hover:border-muted"
    >
      <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted">
        <time dateTime={post.date || undefined}>{post.date.replaceAll("-", ".")}</time>
        {externalUrl && (
          <span className="flex items-center gap-1">
            note
            <ArrowUpRight aria-hidden strokeWidth={1.5} className="h-4 w-4" />
          </span>
        )}
        {/* noteの記事と高さが揃うように、タグは「note」と同じ右上に出す */}
        {!externalUrl && post.tags.length > 0 && (
          <ul className="flex min-w-0 flex-wrap justify-end gap-x-3 text-accent">
            {post.tags.map((t) => (
              <li key={t}>#{t}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-3 flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold leading-snug transition-colors group-hover:text-accent">
            {post.title}
          </h2>
          {post.summary && (
            <p className="mt-1 line-clamp-2 text-xs leading-snug text-fg/75">{post.summary}</p>
          )}
        </div>
        {post.image && (
          <div className="relative aspect-[4/3] w-28 shrink-0">
            <Image src={post.image} alt="" fill sizes="112px" className="object-cover" />
          </div>
        )}
      </div>
    </Link>
  );
}
