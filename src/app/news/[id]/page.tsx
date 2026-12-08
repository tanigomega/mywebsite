import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import BackLink from "@/components/ui/BackLink";
import { newsCategoryColor } from "@/components/ui/colors";
import { getNews, news } from "@/data/news";

export function generateStaticParams() {
  return news.map((n) => ({ id: n.id }));
}

export async function generateMetadata(props: PageProps<"/news/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  return { title: getNews(id)?.title ?? "NEWS" };
}

export default async function NewsDetailPage(props: PageProps<"/news/[id]">) {
  const { id } = await props.params;
  const item = getNews(id);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <PageHeader label="NEWS" sub="おしらせ" color="pink" />
      <article className="rounded-[2rem] bg-paper p-6 shadow-sm sm:p-10">
        <div className="flex items-center gap-3">
          <time dateTime={item.date} className="font-mono text-sm text-ink-soft">
            {item.date.replaceAll("-", ".")}
          </time>
          <span
            className={`rounded-full ${newsCategoryColor[item.category]} px-3 py-0.5 text-[11px] font-bold text-white`}
          >
            {item.category}
          </span>
        </div>
        <h2 className="mt-3 border-b-2 border-dashed border-pink-soft pb-5 text-2xl font-black leading-snug">
          {item.title}
        </h2>
        <div className="mt-6 space-y-4 leading-loose">
          {item.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
      <div className="mt-10 text-center">
        <BackLink href="/news" label="NEWS 一覧へ" />
      </div>
    </div>
  );
}
