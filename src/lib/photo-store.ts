// 管理画面からアップロードした写真の追加・削除と、トップに出す写真の選択。
// 実際の置き場所（フォルダか Vercel Blob か）は photo-storage.ts が決めます。
// サーバーでだけ使います。

import { randomUUID } from "node:crypto";
import { unstable_cache } from "next/cache";
import sharp from "sharp";
import { photos as codePhotos, type Photo } from "@/data/photos";
import { profile } from "@/data/site";
import { storage, usesBlob, type JsonName } from "@/lib/photo-storage";

export type UploadedPhoto = Photo & { id: string; createdAt: string };

const UPLOADED = "uploaded-photos.json"; // アップロードした写真の情報
const HERO = "hero-photos.json"; // トップに出す写真の src の一覧

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20MB
const MAX_EDGE = 2400; // 長い辺をこのサイズまで縮める

// Blob を読む回数を減らすため、読んだ中身を使い回す。
// 管理画面で変更したときは、actions.ts の updateTag(PHOTOS_TAG) ですぐ読み直す
export const PHOTOS_TAG = "photos";
const readCached = unstable_cache((name: JsonName) => storage.readJson<unknown>(name), ["photo-json"], {
  tags: [PHOTOS_TAG],
  revalidate: 6 * 60 * 60,
});

// 表示用に読む。読めなくても（Blob の無料枠を超えたときなど）サイトは止めず、photos.ts の写真だけで表示する
async function readForDisplay<T>(name: JsonName): Promise<T | null> {
  try {
    return (await (usesBlob ? readCached(name) : storage.readJson(name))) as T | null;
  } catch (e) {
    console.error(`${name} を読み込めませんでした`, e);
    return null;
  }
}

export async function listUploadedPhotos(): Promise<UploadedPhoto[]> {
  return (await readForDisplay<UploadedPhoto[]>(UPLOADED)) ?? [];
}

// photos.ts に書いた写真 ＋ 管理画面からアップロードした写真
export async function listAllPhotos(): Promise<Photo[]> {
  const uploaded = await listUploadedPhotos();
  return [
    ...codePhotos,
    ...uploaded.map(({ src, title, date, place }) => ({ src, title, date, place })),
  ];
}

// ---- トップの写真 ----

// トップに出すと選んだ写真の src
export async function listHeroSrcs(): Promise<string[]> {
  return (await readForDisplay<string[]>(HERO)) ?? defaultHeroSrcs();
}

// 管理画面でまだ選んでいないとき：photos.ts で top: true の写真
const defaultHeroSrcs = () => codePhotos.filter((p) => p.top).map((p) => p.src);

// トップに出す写真。右下の枠に出す詳細（タイトル・場所・撮影日）もいっしょに渡す
export type HeroPhoto = { src: string; alt: string; title?: string; place?: string; date?: string };

const toHero = (p: Photo): HeroPhoto => ({
  src: p.src,
  alt: p.place ? `${p.title}（${p.place}）` : p.title,
  title: p.title,
  place: p.place,
  date: p.date,
});

// 写真一覧の並び順。1枚も選んでいなければ site.ts の写真を出す
export async function getHeroPhotos(): Promise<HeroPhoto[]> {
  const selected = new Set(await listHeroSrcs());
  const all = await listAllPhotos();
  const heroes = all.filter((p) => selected.has(p.src)).map(toHero);
  if (heroes.length > 0) return heroes;
  // site.ts の写真が写真一覧にあれば、その詳細を使う
  const fallback = all.find((p) => p.src === profile.heroImage);
  return [fallback ? toHero(fallback) : { src: profile.heroImage, alt: profile.heroAlt }];
}

export async function setHero(src: string, on: boolean) {
  // 実在する写真の src だけを受け付ける
  if (!(await listAllPhotos()).some((p) => p.src === src)) return;
  await storage.updateJson<string[]>(HERO, (current) => {
    const rest = (current ?? defaultHeroSrcs()).filter((s) => s !== src);
    return on ? [...rest, src] : rest;
  });
}

// 写真に記録されている撮影日（EXIF の "2025:08:31 18:08:42"）を "2025-08-31" にする
function readExifDate(exif: Buffer | undefined) {
  const m = exif?.toString("latin1").match(/(\d{4}):(\d{2}):(\d{2}) \d{2}:\d{2}:\d{2}/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

export class UploadError extends Error {}

export async function savePhoto(
  file: File,
  // takenAt：ブラウザで縮小すると撮影日の記録が消えるので、縮小前に読んだものを受け取る
  info: { title: string; date?: string; place?: string; takenAt?: string },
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
  const src = await storage.saveImage(id, jpeg);

  const photo: UploadedPhoto = {
    id,
    src,
    title: info.title,
    date: info.date || info.takenAt || exifDate || new Date().toISOString().slice(0, 10),
    place: info.place || undefined,
    createdAt: new Date().toISOString(),
  };
  try {
    await storage.updateJson<UploadedPhoto[]>(UPLOADED, (current) => [photo, ...(current ?? [])]);
  } catch (e) {
    // 一覧に載せられなかった画像は、どこからも見えないまま残るので消しておく
    await storage.deleteImage(id).catch(() => {});
    throw e;
  }
  return photo;
}

export async function deletePhoto(id: string) {
  const target = ((await storage.readJson<UploadedPhoto[]>(UPLOADED)) ?? []).find((p) => p.id === id);
  if (!target) return;
  // トップの写真に選ばれていたら外す
  if ((await storage.readJson<string[]>(HERO))?.includes(target.src)) {
    await storage.updateJson<string[]>(HERO, (current) =>
      (current ?? defaultHeroSrcs()).filter((s) => s !== target.src),
    );
  }
  await storage.updateJson<UploadedPhoto[]>(UPLOADED, (current) =>
    (current ?? []).filter((p) => p.id !== id),
  );
  // id は自分で作った UUID だけを受け付けるので、ほかの場所のファイルは消せない
  await storage.deleteImage(target.id);
}
