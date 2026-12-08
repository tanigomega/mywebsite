import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import MediaList from "@/components/ui/MediaList";
import { movies } from "@/data/media";

export const metadata: Metadata = { title: "MOVIE" };

export default function MoviePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <PageHeader label="MOVIE" sub="どうが" color="pink" />
      <MediaList items={movies} />
    </div>
  );
}
