import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import MediaList from "@/components/ui/MediaList";
import { music } from "@/data/media";

export const metadata: Metadata = { title: "MUSIC" };

export default function MusicPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <PageHeader label="MUSIC" sub="おんがく" color="lilac" />
      <MediaList items={music} />
    </div>
  );
}
