import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Friend } from "@/data/friends";

// 友達のサイト一覧。PCでは2列、スマホでは1列。1つの枠全体がリンクになる
export default function FriendList({ friends }: { friends: Friend[] }) {
  return (
    <ul className="grid gap-x-8 pt-px sm:grid-cols-2">
      {friends.map((f) => (
        <li key={f.url} className="-mt-px border-y border-line">
          <a
            href={f.url}
            target="_blank"
            rel="noopener"
            className="group flex items-center gap-4 py-2"
          >
            <span
              aria-hidden
              className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-panel text-lg font-semibold text-muted ring-1 ring-line"
            >
              {f.icon ? (
                <Image src={f.icon} alt="" fill sizes="96px" className="object-cover" />
              ) : (
                Array.from(f.name)[0]
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold transition-colors group-hover:text-accent">
                {f.name}
              </span>
              <span className="block text-sm text-muted">{f.comment}</span>
            </span>
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.5}
              className="h-4 w-4 shrink-0 transition-colors group-hover:text-accent"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
