import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PhotoGallery from "@/components/ui/PhotoGallery";
import { photos } from "@/data/photos";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Photos" };

export default function PhotosPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/photos")} />
      <p className="mt-6 text-sm text-muted">月ごとにまとめています。写真をタップすると大きく表示します。</p>
      <div className="mt-10">
        {photos.length === 0 ? (
          <p className="py-16 text-center font-mono text-sm text-muted">coming soon</p>
        ) : (
          <PhotoGallery photos={photos} />
        )}
      </div>
    </div>
  );
}
