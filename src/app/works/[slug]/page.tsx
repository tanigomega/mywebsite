import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import BackLink from "@/components/ui/BackLink";
import { getWork, works } from "@/data/works";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: getWork(slug)?.title ?? "WORKS" };
}

export default async function WorkDetailPage(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <PageHeader label="WORKS" sub="さくひん" color="sun" />
      <article className="overflow-hidden rounded-[2rem] border-4 border-white bg-paper shadow-sm">
        <div className="bg-gradient-to-r from-sun-soft to-pink-soft px-6 py-10 sm:px-10">
          <p className="text-sm font-bold text-aqua">
            {work.category}
            <span className="ml-3 font-mono text-ink-soft">{work.year}</span>
          </p>
          <h2 className="mt-2 text-3xl font-black">{work.title}</h2>
        </div>
        <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_220px]">
          <div className="space-y-4 leading-loose">
            {work.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <aside className="space-y-5">
            <div>
              <h3 className="mb-2 text-xs font-black tracking-widest text-pink">TECH</h3>
              <ul className="flex flex-wrap gap-1.5">
                {work.tech.map((t) => (
                  <li key={t} className="rounded-full bg-cream px-3 py-1 text-xs font-bold">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {work.url && (
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-aqua px-4 py-2.5 text-sm font-bold text-white hover:bg-pink"
              >
                見に行く <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
          </aside>
        </div>
      </article>
      <div className="mt-10 text-center">
        <BackLink href="/works" label="WORKS 一覧へ" />
      </div>
    </div>
  );
}
