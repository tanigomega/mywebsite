// 管理画面からアップロードした写真の保存（ローカル保存版）。
// 画像は public/uploads/、写真の情報は data/uploaded-photos.json に保存します。
// どちらも .gitignore 済みなので GitHub には上がりません。
// 公開するときは、この中身を Vercel Blob などの保存先に差し替えます（呼び出し側は変えなくてよい）。
// サーバーでだけ使います。

import { randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { Photo } from "@/data/photos";

export type UploadedPhoto = Photo & { id: string; createdAt: string };

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MANIFEST = path.join(process.cwd(), "data", "uploaded-photos.json");

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20MB
const MAX_EDGE = 2400; // 長い辺をこのサイズまで縮める

export async function listUploadedPhotos(): Promise<UploadedPhoto[]> {
  try {
    return JSON.parse(await readFile(MANIFEST, "utf-8")) as UploadedPhoto[];
  } catch {
    return []; // まだ1枚もアップロードしていない
  }
}

async function saveManifest(list: UploadedPhoto[]) {
  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST, JSON.stringify(list, null, 2) + "\n", "utf-8");
}

// 写真に記録されている撮影日（EXIF の "2025:08:31 18:08:42"）を "2025-08-31" にする
function readExifDate(exif: Buffer | undefined) {
  const m = exif?.toString("latin1").match(/(\d{4}):(\d{2}):(\d{2}) \d{2}:\d{2}:\d{2}/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

export class UploadError extends Error {}

export async function savePhoto(
  file: File,
  info: { title: string; date?: string; place?: string },
): Promise<UploadedPhoto> {
  if (file.size === 0) throw new UploadError("画像が選ばれていません");
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError("画像が大きすぎます（20MBまで）");

  const input = Buffer.from(await file.arrayBuffer());

  let jpeg: Buffer;
  let exifDate: string | null = null;
  try {
    const image = sharp(input);
    exifDate = readExifDate((await image.metadata()).exif);
    jpeg = await image
      .rotate() // スマホ写真の向きを直す
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true }) // 位置情報などのメタデータはここで消える
      .toBuffer();
  } catch {
    throw new UploadError(
      "この画像は読み込めませんでした。iPhone の HEIC 形式は未対応なので、JPEG か PNG にしてください",
    );
  }

  const id = randomUUID();
  const fileName = `${id}.jpg`;
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, fileName), jpeg);

  const photo: UploadedPhoto = {
    id,
    src: `/uploads/${fileName}`,
    title: info.title,
    date: info.date || exifDate || new Date().toISOString().slice(0, 10),
    place: info.place || undefined,
    createdAt: new Date().toISOString(),
  };
  await saveManifest([photo, ...(await listUploadedPhotos())]);
  return photo;
}

export async function deletePhoto(id: string) {
  const list = await listUploadedPhotos();
  const target = list.find((p) => p.id === id);
  if (!target) return;
  // id は自分で作った UUID だけを受け付けるので、ほかの場所のファイルは消せない
  await rm(path.join(UPLOAD_DIR, `${target.id}.jpg`), { force: true });
  await saveManifest(list.filter((p) => p.id !== id));
}
