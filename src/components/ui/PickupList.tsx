import Image from "next/image";
import Link from "next/link";

export type PickupItem = {
  kind: "WORKS" | "BLOG" | "PHOTOS";
  href: string;
  title: string;
  meta: string; // 日付や年
  summary?: string;
  image?: string;
};

// TOPの右側に出す新着。Works・Blog・Photos の最新を1つずつ並べる
export default function PickupList({ items }: { items: PickupItem[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((item) => (
        <li key={item.kind} className="border-b border-line">
          <Link href={item.href} className="group block py-5">
            {item.image && (
              <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded bg-panel">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <p className="font-mono text-[11px] tracking-widest">
              <span className="text-accent">{item.kind}</span>
              <span className="text-muted"> · {item.meta}</span>
            </p>
            <p className="mt-1.5 font-semibold transition-colors group-hover:text-accent">
              {item.title}
            </p>
            {item.summary && (
              <p className="mt-1 line-clamp-2 text-sm text-muted">{item.summary}</p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
