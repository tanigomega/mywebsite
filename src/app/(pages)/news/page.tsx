import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import NewsList from "@/components/ui/NewsList";
import { news } from "@/data/news";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/news")} />
      <div className="mt-12">
        <NewsList items={news} />
      </div>
    </div>
  );
}
