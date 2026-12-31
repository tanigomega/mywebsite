import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import BackLink from "@/components/ui/BackLink";
import Markdown from "@/components/ui/Markdown";
import { siteName } from "@/data/site";
import { getPost, getPosts } from "@/lib/posts";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.summary,
    // X などに記事を貼ったときのカード。記事に image があれば、その画像を出す
    openGraph: {
      siteName,
      type: "article",
      locale: "ja_JP",
      ...(post.image && { images: post.image }),
    },
    twitter: { card: "summary", ...(post.image && { images: post.image }) },
  };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);
  if (!post) notFound();
  if (post.externalUrl) redirect(post.externalUrl); // note の記事は note で読んでもらう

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
        <div className="mt-10">
          <Markdown>{post.content}</Markdown>
        </div>
      </article>
    </div>
  );
}
