"use server";

// 管理画面のサーバー処理。
// どの処理も、ページ側の確認とは別に、ここで毎回ログイン済みかを確かめる。

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import {
  checkPassword,
  clearFailures,
  createSession,
  deleteSession,
  isAdminConfigured,
  isLockedOut,
  isLoggedIn,
  recordFailure,
} from "@/lib/auth";
import { deletePhoto, PHOTOS_TAG, savePhoto, setHero, UploadError } from "@/lib/photo-store";

export type FormState = { error?: string; message?: string } | undefined;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function clientKey() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!isAdminConfigured()) {
    return {
      error:
        "環境変数の設定が足りません。ADMIN_PASSWORD を入れ（公開サイトでは16文字以上）、SESSION_SECRET は32文字以上にしてください",
    };
  }
  const key = await clientKey();
  if (isLockedOut(key)) {
    return { error: "失敗が続いたため、しばらくログインできません。15分ほど待ってください" };
  }
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    recordFailure(key);
    await sleep(1000); // 連続で試しにくくする
    return { error: "パスワードが違います" };
  }
  clearFailures(key);
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function uploadPhoto(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!(await isLoggedIn())) redirect("/admin/login");

  const file = formData.get("file");
  const title = String(formData.get("title") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const place = String(formData.get("place") ?? "").trim();
  const takenAt = String(formData.get("takenAt") ?? "");

  if (!(file instanceof File)) return { error: "画像を選んでください" };
  if (!title) return { error: "タイトルを入れてください" };
  if (title.length > 100 || place.length > 100) return { error: "タイトルと場所は100文字までです" };
  if (takenAt && !DATE_RE.test(takenAt)) return { error: "撮影日を読み取れませんでした" };
  if (date && !DATE_RE.test(date)) return { error: "日付の形式が正しくありません" };

  try {
    const photo = await savePhoto(file, { title, date, place, takenAt });
    updateTag(PHOTOS_TAG);
    revalidatePath("/"); // TOPの Pickup に最新の写真が出る
    revalidatePath("/photos");
    revalidatePath("/admin");
    return { message: `「${photo.title}」を追加しました（${photo.date}）` };
  } catch (e) {
    if (e instanceof UploadError) return { error: e.message };
    console.error(e);
    return { error: "保存に失敗しました" };
  }
}

export async function removePhoto(formData: FormData) {
  if (!(await isLoggedIn())) redirect("/admin/login");
  const id = String(formData.get("id") ?? "");
  // randomUUID で作った id の形だけ受け付ける
  if (!/^[0-9a-f-]{36}$/.test(id)) return;
  await deletePhoto(id);
  updateTag(PHOTOS_TAG);
  revalidatePath("/", "layout"); // トップの写真は子ページの背景にも使うので、全ページ更新する
}

// トップに出す写真の ON / OFF
export async function toggleHero(formData: FormData) {
  if (!(await isLoggedIn())) redirect("/admin/login");
  const src = String(formData.get("src") ?? "");
  const on = formData.get("on") === "1";
  await setHero(src, on); // 実在する写真かどうかは setHero の中で確かめる
  updateTag(PHOTOS_TAG);
  revalidatePath("/", "layout"); // 子ページの背景にも使うので、全ページ更新する
}
