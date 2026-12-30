"use client";

import { useActionState, useEffect, useState } from "react";
import { uploadPhoto } from "./actions";
import { shrinkPhoto } from "./shrink-photo";

const inputClass =
  "mt-2 block w-full rounded border border-line bg-panel px-3 py-2.5 outline-none focus:border-accent";

export default function UploadForm() {
  const [preview, setPreview] = useState<string | null>(null);
  // 送信するとフォームは React が自動で空にするので、プレビューも一緒に消す
  const [state, action, pending] = useActionState(
    async (prev: Awaited<ReturnType<typeof uploadPhoto>>, formData: FormData) => {
      try {
        const original = formData.get("file");
        if (original instanceof File) {
          const { file, takenAt } = await shrinkPhoto(original);
          formData.set("file", file);
          if (takenAt) formData.set("takenAt", takenAt);
        }
      } catch {
        setPreview(null);
        return { error: "この画像は読み込めませんでした。JPEG か PNG にしてください" };
      }
      const result = await uploadPhoto(prev, formData);
      setPreview(null);
      return result;
    },
    undefined,
  );

  // プレビュー用の URL は使い終わったら解放する
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  return (
    <form action={action} className="grid gap-8 md:grid-cols-[240px_1fr]">
      <label className="group relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-line bg-panel text-center transition-colors hover:border-accent">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- 選んだファイルのプレビューなので next/image は使えない
          <img src={preview} alt="選んだ画像のプレビュー" className="h-full w-full object-cover" />
        ) : (
          <span className="px-4 font-mono text-xs text-muted group-hover:text-accent">
            click to choose
            <br />
            JPEG / PNG / WebP
          </span>
        )}
        <input
          type="file"
          name="file"
          accept="image/jpeg,image/png,image/webp"
          required
          className="sr-only"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setPreview(f ? URL.createObjectURL(f) : null);
          }}
        />
      </label>

      <div className="space-y-5">
        <label className="block">
          <span className="font-mono text-xs text-muted">title *</span>
          <input name="title" required maxLength={100} className={inputClass} />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-xs text-muted">date（空なら写真の撮影日）</span>
            <input type="date" name="date" className={inputClass} />
          </label>
          <label className="block">
            <span className="font-mono text-xs text-muted">place</span>
            <input name="place" maxLength={100} className={inputClass} />
          </label>
        </div>

        {state?.error && (
          <p role="alert" className="text-sm text-red-700">
            {state.error}
          </p>
        )}
        {state?.message && (
          <p role="status" className="text-sm text-accent">
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="rounded bg-accent px-6 py-2.5 font-mono text-sm font-semibold text-canvas transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {pending ? "uploading..." : "upload"}
        </button>
      </div>
    </form>
  );
}
