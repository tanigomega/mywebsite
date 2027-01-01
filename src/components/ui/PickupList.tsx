import Image from "next/image";
import Link from "next/link";

export type PickupItem = {
  kind: "PROJECTS" | "BLOG" | "PHOTOS";
  href: string;
  title: string;
  meta: string; // 日付や年
  summary?: string;
  image?: string;
};

// TOPの下側に出すおすすめ。Works・Blog・Photos から1つずつ、PCでは横に並べる
export default function PickupList({ items }: { items: PickupItem[] }) {
  return (
    <ul className="grid gap-x-8 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.kind} className="border-t border-fg/25">
          <Link
            href={item.href}
            {...(item.href.startsWith("https://") && { target: "_blank", rel: "noopener noreferrer" })}
            className="group flex items-start gap-4 py-4"
          >
            {item.image && (
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-panel">
                <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
              </div>
            )}
            <div className="min-w-0">
              <p className="font-mono text-[11px]">
                <span className="text-accent">{item.kind}</span>
                <span className="text-fg/75"> · {item.meta}</span>
              </p>
              <p className="mt-1 font-semibold transition-colors group-hover:text-accent">
                {item.title}
              </p>
              {item.summary && (
                <p className="mt-0.5 line-clamp-1 text-sm text-fg/75">{item.summary}</p>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
