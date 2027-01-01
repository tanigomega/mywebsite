import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import WorksList from "@/components/ui/WorksList";
import { works } from "@/data/works";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Projects" };

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/works")} />
      <div className="mt-10">
        <WorksList works={works} />
        <div className="mt-6">
          <p className="mt-6 text-sm text-muted">随時更新中！おそらくXの方が情報を出すのが早いです。</p>
        </div>
      </div>
    </div>
  );
}
