// ブログ記事の読み込み。記事は content/blog/ に1記事1ファイルの Markdown で置く。
// ・ファイル名がそのまま URL（/blog/ファイル名）になる
// ・「_」で始まるファイルは表示しない（下書き・ひな形用）
// ・本文が note の埋め込みコード（かURL）だけのファイルは、一覧から直接 note へ飛ぶ記事になる。
//   題名・日付・画像は note から取るので、先頭の --- の部分は書かなくてよい（書けばそちらを優先）

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { fetchNoteInfo, getNoteId, noteCodeToUrl } from "@/lib/note";

export type Post = {
  slug: string;
  date: string; // YYYY-MM-DD（note から取れなかったときだけ空）
  title: string;
  tags: string[];
  content: string; // Markdown の本文
  summary?: string; // 一覧の題名の下に出る短い説明
  image?: string; // 一覧に出る画像
  externalUrl?: string; // note の記事なら、その URL
};

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

async function parsePost(file: string, raw: string): Promise<Post> {
  // 先頭の --- で囲まれた部分が記事の情報、その後ろが本文
  const text = raw.replace(/^\uFEFF/, "");
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(text);
  const meta = (match ? (parse(match[1]) ?? {}) : {}) as {
    title?: unknown;
    date?: unknown;
    tags?: unknown;
    summary?: unknown;
    image?: unknown;
  };
  const content = match ? match[2] : text;

  const noteId = getNoteId(noteCodeToUrl(content));
  const note = noteId ? await fetchNoteInfo(noteId) : undefined;

  const title = String(meta.title ?? note?.title ?? (note ? "noteの記事" : ""));
  const date = String(meta.date ?? note?.date ?? "");
  if (!title) throw new Error(`content/blog/${file}：先頭に --- で囲んで title と date を書いてください`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) && !(note && !date)) {
    throw new Error(`content/blog/${file}：date は 2026-12-30 の形で書いてください`);
  }
  const image = meta.image ? String(meta.image) : note?.image;
  if (meta.image && !image?.startsWith("/")) {
    throw new Error(`content/blog/${file}：image は /images/blog/〇〇.jpg の形で書いてください`);
  }
  return {
    slug: file.replace(/\.md$/, ""),
    date,
    title,
    tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
    content,
    summary: meta.summary ? String(meta.summary) : undefined,
    image,
    externalUrl: note?.url,
  };
}

// 新しい順
export async function getPosts(): Promise<Post[]> {
  const files = (await readdir(POSTS_DIR)).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
  const posts = await Promise.all(
    files.map(async (f) => parsePost(f, await readFile(path.join(POSTS_DIR, f), "utf-8"))),
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}
