// 写真と、その情報（JSON）の置き場所。
// - ふだん（自分のパソコンや自分のサーバー）：フォルダに保存する
// - Vercel Blob をつないだとき（BLOB_STORE_ID がある）：Blob に保存する
// どちらを使うかは環境変数だけで決まるので、置き場所を変えてもほかのコードは直さなくてよい。
// サーバーでだけ使います。photo-store.ts 以外からは使いません。

import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobNotFoundError, BlobPreconditionFailedError, del, head, put } from "@vercel/blob";

export const usesBlob = Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);

// data/ に置く JSON の名前
export type JsonName = "uploaded-photos.json" | "hero-photos.json";

type Storage = {
  // まだ無ければ null。読み込みに失敗したときは、空とは区別してエラーにする
  readJson<T>(name: JsonName): Promise<T | null>;
  // 今の中身を読んで、書き換えて保存する
  updateJson<T>(name: JsonName, change: (current: T | null) => T): Promise<void>;
  // 保存して、画像の src を返す
  saveImage(id: string, jpeg: Buffer): Promise<string>;
  deleteImage(id: string): Promise<void>;
};

// ---- フォルダに保存する ----

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const DATA_DIR = path.join(process.cwd(), "data");

const localStorage: Storage = {
  async readJson<T>(name: JsonName) {
    let text: string;
    try {
      text = await readFile(path.join(DATA_DIR, name), "utf-8");
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw e;
    }
    return JSON.parse(text) as T;
  },
  async updateJson<T>(name: JsonName, change: (current: T | null) => T) {
    const next = change(await localStorage.readJson<T>(name));
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(path.join(DATA_DIR, name), JSON.stringify(next, null, 2) + "\n", "utf-8");
  },
  async saveImage(id, jpeg) {
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, `${id}.jpg`), jpeg);
    return `/uploads/${id}.jpg`;
  },
  async deleteImage(id) {
    await rm(path.join(UPLOAD_DIR, `${id}.jpg`), { force: true });
  },
};

// ---- Vercel Blob に保存する ----

const YEAR = 365 * 24 * 60 * 60;
const MAX_TRIES = 3;

// JSON と、その版を表す印（etag）を読む
async function readBlobJson<T>(name: JsonName): Promise<{ data: T; etag: string } | null> {
  let info;
  try {
    info = await head(`data/${name}`);
  } catch (e) {
    if (e instanceof BlobNotFoundError) return null;
    throw e;
  }
  // 上書きしてから最大1分ほどは古い中身が返ることがあるので、版ごとに URL を変えて必ず新しいものを読む
  const res = await fetch(`${info.url}?v=${encodeURIComponent(info.etag)}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`${name} を読み込めませんでした（${res.status}）`);
  return { data: (await res.json()) as T, etag: info.etag };
}

const blobStorage: Storage = {
  async readJson<T>(name: JsonName) {
    return (await readBlobJson<T>(name))?.data ?? null;
  },
  async updateJson<T>(name: JsonName, change: (current: T | null) => T) {
    for (let i = 1; ; i++) {
      const current = await readBlobJson<T>(name);
      try {
        await put(`data/${name}`, JSON.stringify(change(current?.data ?? null), null, 2), {
          access: "public",
          contentType: "application/json",
          cacheControlMaxAge: 60,
          // 読んでから保存するまでに別の保存があったら、上書きせずに読み直す
          ...(current ? { allowOverwrite: true, ifMatch: current.etag } : {}),
        });
        return;
      } catch (e) {
        if (!(e instanceof BlobPreconditionFailedError) || i >= MAX_TRIES) throw e;
      }
    }
  },
  async saveImage(id, jpeg) {
    // 名前は毎回新しく、中身は変わらないので、長く使い回してもらう
    const { url } = await put(`photos/${id}.jpg`, jpeg, {
      access: "public",
      contentType: "image/jpeg",
      cacheControlMaxAge: YEAR,
    });
    return url;
  },
  async deleteImage(id) {
    await del(`photos/${id}.jpg`);
  },
};

export const storage = usesBlob ? blobStorage : localStorage;
