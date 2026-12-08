import { ExternalLink } from "lucide-react";
import type { MediaItem } from "@/data/media";

// MUSIC / MOVIE 共通の一覧
export default function MediaList({ items }: { items: MediaItem[] }) {
  if (items.length === 0) {
    return <p className="py-10 text-center font-bold text-ink-soft">じゅんびちゅう…</p>;
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {items.map((m) => (
        <li
          key={`${m.date}-${m.title}`}
          className="overflow-hidden rounded-[2rem] border-4 border-white bg-paper shadow-sm"
        >
          {m.youtubeId ? (
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${m.youtubeId}`}
                title={m.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-lilac-soft to-pink-soft text-sm font-bold text-ink-soft">
              NO VIDEO
            </div>
          )}
          <div className="p-6">
            <time dateTime={m.date} className="font-mono text-xs text-ink-soft">
              {m.date.replaceAll("-", ".")}
            </time>
            <h2 className="mt-1 text-lg font-black">{m.title}</h2>
            <p className="mt-2 text-sm text-ink-soft">{m.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {m.tags.map((t) => (
                <span key={t} className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-bold">
                  {t}
                </span>
              ))}
              {m.url && (
                <a
                  href={m.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto flex items-center gap-1 text-sm font-bold text-pink hover:underline"
                >
                  ひらく <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
