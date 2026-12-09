import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import WorksGrid from "@/components/ui/WorksGrid";
import { works } from "@/data/works";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/works")} />
      <div className="mt-10">
        <WorksGrid works={works} />
      </div>
    </div>
  );
}
