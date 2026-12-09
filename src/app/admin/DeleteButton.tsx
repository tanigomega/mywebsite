"use client";

import { removePhoto } from "./actions";

export default function DeleteButton({ id, title }: { id: string; title: string }) {
  return (
    <form
      action={removePhoto}
      onSubmit={(e) => {
        if (!confirm(`「${title}」を削除しますか？元に戻せません。`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="rounded border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-red-400 hover:text-red-400"
      >
        delete
      </button>
    </form>
  );
}
