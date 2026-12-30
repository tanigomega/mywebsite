// 送る前に、大きな写真をブラウザで縮小する。
// Vercel は一度に約4.5MBまでしか受け取れないため。小さい写真はそのまま送る。

const MAX_SEND_BYTES = 4 * 1000 * 1000;
const MAX_EDGE = 2400; // photo-store.ts と同じ

export async function shrinkPhoto(file: File): Promise<{ file: File; takenAt?: string }> {
  if (file.size <= MAX_SEND_BYTES) return { file };

  // 縮小すると撮影日の記録（EXIF の "2025:08:31 18:08:42"）が消えるので、先に読んでおく
  const start = new TextDecoder("latin1").decode(await file.slice(0, 256 * 1024).arrayBuffer());
  const m = start.match(/(\d{4}):(\d{2}):(\d{2}) \d{2}:\d{2}:\d{2}/);
  const takenAt = m ? `${m[1]}-${m[2]}-${m[3]}` : undefined;

  const bitmap = await createImageBitmap(file); // スマホ写真の向きもここで直る
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas が使えません");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // まだ大きければ、画質を少しずつ下げる
  for (const quality of [0.92, 0.85, 0.75, 0.6]) {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (blob && blob.size <= MAX_SEND_BYTES) {
      return { file: new File([blob], "photo.jpg", { type: "image/jpeg" }), takenAt };
    }
  }
  throw new Error("縮小しても大きすぎます");
}
