import Image from "next/image";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { listUploadedPhotos } from "@/lib/photo-store";
import { logout } from "./actions";
import UploadForm from "./UploadForm";
import DeleteButton from "./DeleteButton";

export default async function AdminPage() {
  if (!(await isLoggedIn())) redirect("/admin/login");
  const uploaded = await listUploadedPhotos();

  return (
    <div className="space-y-16">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-accent">管理画面</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Photos<span className="text-accent">.</span>
          </h1>
        </div>
        <form action={logout}>
          <button type="submit" className="font-mono text-xs text-muted hover:text-accent">
            logout
          </button>
        </form>
      </div>

      <section>
        <h2 className="mb-6 font-mono text-xs tracking-widest text-muted">ADD PHOTO</h2>
        <UploadForm />
      </section>

      <section>
        <h2 className="mb-6 font-mono text-xs tracking-widest text-muted">
          UPLOADED ({uploaded.length})
        </h2>
        {uploaded.length === 0 ? (
          <p className="text-sm text-muted">まだアップロードした写真はありません。</p>
        ) : (
          <ul className="border-t border-line">
            {uploaded.map((p) => (
              <li key={p.id} className="flex items-center gap-4 border-b border-line py-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded bg-panel">
                  <Image src={p.src} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.title}</p>
                  <p className="font-mono text-[11px] text-muted">
                    {p.date.replaceAll("-", ".")}
                    {p.place && ` · ${p.place}`}
                  </p>
                </div>
                <DeleteButton id={p.id} title={p.title} />
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-muted">
          ※ ここに出るのは管理画面から追加した写真だけです。src/data/photos.ts
          に書いた写真はコードで管理します。
        </p>
      </section>
    </div>
  );
}
