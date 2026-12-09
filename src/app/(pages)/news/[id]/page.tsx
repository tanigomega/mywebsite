import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/ui/BackLink";
import { getNews, news } from "@/data/news";

export function generateStaticParams() {
  return news.map((n) => ({ id: n.id }));
}

export async function generateMetadata(props: PageProps<"/news/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  return { title: getNews(id)?.title ?? "News" };
}

export default async function NewsDetailPage(props: PageProps<"/news/[id]">) {
  const { id } = await props.params;
  const item = getNews(id);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6">
      <div className="pt-12">
        <BackLink href="/news" label="news" />
      </div>
      <article>
        <header className="border-b border-line pb-10 pt-12">
          <p className="flex items-center gap-4 font-mono text-xs">
            <time dateTime={item.date} className="text-muted">
              {item.date.replaceAll("-", ".")}
            </time>
            <span className="tracking-widest text-accent">{item.category}</span>
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {item.title}
          </h1>
        </header>
        <div className="mt-10 space-y-5 leading-loose text-fg/90">
          {item.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
