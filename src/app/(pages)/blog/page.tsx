import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PostCard from "@/components/ui/PostCard";
import { getNav } from "@/data/site";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/blog")} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      <p className="mt-6 text-sm text-muted">
        求：文章を書くモチベ×∞<br />
        譲：最大級の感謝
      </p>
    </div>
  );
}
