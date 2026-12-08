import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import NewsList from "@/components/ui/NewsList";
import { news } from "@/data/news";

export const metadata: Metadata = { title: "NEWS" };

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <PageHeader label="NEWS" sub="おしらせ" color="pink" />
      <div className="rounded-[2rem] bg-paper p-6 shadow-sm sm:p-10">
        <NewsList items={news} />
      </div>
    </div>
  );
}
