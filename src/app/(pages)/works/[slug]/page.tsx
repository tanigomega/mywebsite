import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import BackLink from "@/components/ui/BackLink";
import { getWork, works } from "@/data/works";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata(props: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: getWork(slug)?.title ?? "Works" };
}

export default async function WorkDetailPage(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="pt-12">
        <BackLink href="/works" label="works" />
      </div>
      <article>
        <header className="border-b border-line pb-10 pt-12">
          <p className="font-mono text-xs tracking-widest text-accent">
            {work.category.toUpperCase()} · {work.year}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{work.title}</h1>
        </header>
        {work.youtubeId && (
          <div className="mt-10 aspect-video overflow-hidden rounded-lg border border-line">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${work.youtubeId}`}
              title={work.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
        <div className="grid gap-12 pt-10 md:grid-cols-[1fr_260px]">
          <div className="max-w-2xl space-y-5 leading-loose text-fg/90">
            {work.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <aside className="space-y-8 md:border-l md:border-line md:pl-8">
            <div>
              <h2 className="mb-3 font-mono text-xs tracking-widest text-muted">TECH</h2>
              <ul className="flex flex-wrap gap-2">
                {work.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded border border-line px-2 py-0.5 font-mono text-xs"
                  >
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
                className="inline-flex items-center gap-2 rounded bg-accent px-5 py-2.5 font-mono text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
              >
                visit <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            )}
          </aside>
        </div>
        {work.updates && (
          <section className="mt-20 border border-line p-6 sm:p-8">
            <h2 className="text-lg font-semibold">Updates</h2>
            <ul className="mt-5 divide-y divide-line border-t border-line text-sm">
              {work.updates.map((item) => (
                <li
                  key={item.date + item.title}
                  className="grid grid-cols-[80px_1fr] items-baseline gap-4 py-3"
                >
                  <span className="font-mono text-xs text-muted">{item.date}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
