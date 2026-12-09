import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { photos } from "@/data/photos";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Photos" };

export default function PhotosPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/photos")} />
      {photos.length === 0 ? (
        <p className="py-16 text-center font-mono text-sm text-muted">coming soon</p>
      ) : (
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <li key={p.src}>
              {/* クリックで元の大きさの画像を開く */}
              <a
                href={p.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-lg border border-line bg-panel"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.src}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-3 px-4 py-3">
                  <span className="font-semibold">{p.title}</span>
                  <span className="font-mono text-[11px] text-muted">
                    {p.place && `${p.place} · `}
                    {p.date.replaceAll("-", ".")}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
