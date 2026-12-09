import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/ui/BackLink";
import { getPost, posts } from "@/data/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: getPost(slug)?.title ?? "Blog" };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6">
      <div className="pt-12">
        <BackLink href="/blog" label="blog" />
      </div>
      <article>
        <header className="border-b border-line pb-10 pt-12">
          <p className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <time dateTime={post.date} className="text-muted">
              {post.date.replaceAll("-", ".")}
            </time>
            {post.tags.map((t) => (
              <span key={t} className="text-accent">
                #{t}
              </span>
            ))}
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {post.title}
          </h1>
        </header>
        <div className="mt-10 space-y-5 leading-loose text-fg/90">
          {post.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
