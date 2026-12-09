import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PhotoGallery from "@/components/ui/PhotoGallery";
import { photos as codePhotos } from "@/data/photos";
import { getNav } from "@/data/site";
import { listUploadedPhotos } from "@/lib/photo-store";

export const metadata: Metadata = { title: "Photos" };

export default async function PhotosPage() {
  // photos.ts に書いた写真 ＋ 管理画面からアップロードした写真
  const uploaded = await listUploadedPhotos();
  const photos = [
    ...codePhotos,
    ...uploaded.map(({ src, title, date, place }) => ({ src, title, date, place })),
  ];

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
