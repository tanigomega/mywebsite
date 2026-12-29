// note の記事の扱い（URL・埋め込みコードの読み取りと、題名などの取得）

// 記事のURL（note.com/ユーザー名/n/記事ID）と、埋め込み用のURL（note.com/embed/notes/記事ID）
const NOTE_URL = /^https:\/\/note\.com\/(?:[^/\s]+\/n|embed\/notes)\/(n[0-9a-z]+)\/?(?:[?#]\S*)?$/;

// note の「埋め込み」でコピーできるコード（<iframe …></iframe><script …></script>）
const NOTE_CODE =
  /<iframe\b[^>]*\bsrc="(https:\/\/note\.com\/embed\/notes\/n[0-9a-z]+)[^"]*"[^>]*>\s*<\/iframe>(?:\s*<script\b[^>]*\bsrc="https:\/\/note\.com\/scripts\/embed\.js"[^>]*>\s*<\/script>)?/g;

export function getNoteId(url: string): string | undefined {
  return NOTE_URL.exec(url.trim())?.[1];
}

// 貼り付けた埋め込みコードを、URLだけの段落に直す（``` で囲んだコードの中はそのまま）
export function noteCodeToUrl(markdown: string): string {
  return markdown
    .split(/(^```[\s\S]*?^```)/m)
    .map((part, i) => (i % 2 ? part : part.replace(NOTE_CODE, "\n\n$1\n\n")))
    .join("");
}

export type NoteInfo = { title?: string; date?: string; image?: string; url: string };

// 題名・日付・画像を note から取る（1日1回取り直す）。
// 公式に公開された仕組みではないので、取れないときはリンクだけ返す
export async function fetchNoteInfo(id: string): Promise<NoteInfo> {
  const fallback = { url: `https://note.com/notes/${id}` };
  try {
    const res = await fetch(`https://note.com/api/v3/notes/${id}`, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const { data } = (await res.json()) as {
      data?: { name?: string; publish_at?: string; eyecatch?: string | null; note_url?: string };
    };
    return {
      title: data?.name || undefined,
      date: data?.publish_at?.slice(0, 10),
      image: data?.eyecatch?.startsWith("https://assets.st-note.com/") ? data.eyecatch : undefined,
      url: data?.note_url && getNoteId(data.note_url) ? data.note_url : fallback.url,
    };
  } catch (e) {
    console.warn(`note の記事 ${id} の情報を取れませんでした`, e);
    return fallback;
  }
}
