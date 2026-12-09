import Image from "next/image";
import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { Check } from "lucide-react";
import { listAllPhotos, listHeroSrcs, listUploadedPhotos } from "@/lib/photo-store";
import { logout, toggleHero } from "./actions";
import UploadForm from "./UploadForm";
import DeleteButton from "./DeleteButton";

export default async function AdminPage() {
  if (!(await isLoggedIn())) redirect("/admin/login");
  const [uploaded, all, heroList] = await Promise.all([
    listUploadedPhotos(),
    listAllPhotos(),
    listHeroSrcs(),
  ]);
  // 消えた写真の src が残っていても数えない
  const heroSrcs = new Set(heroList.filter((src) => all.some((p) => p.src === src)));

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
        <h2 className="mb-2 font-mono text-xs tracking-widest text-muted">
          TOP PHOTOS ({heroSrcs.size})
        </h2>
        <p className="mb-6 text-xs text-muted">
          トップに出す写真をクリックで選びます。2枚以上選ぶと、数秒ごとに切り替わります。
          1枚も選ばないときは、いつもの写真（site.ts）が出ます。
        </p>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {all.map((p) => {
            const on = heroSrcs.has(p.src);
            return (
              <li key={p.src}>
                <form action={toggleHero}>
                  <input type="hidden" name="src" value={p.src} />
                  <input type="hidden" name="on" value={on ? "0" : "1"} />
                  <button
                    type="submit"
                    aria-pressed={on}
                    title={on ? `「${p.title}」をトップから外す` : `「${p.title}」をトップに出す`}
                    className={`group relative block aspect-square w-full overflow-hidden rounded bg-panel outline-offset-2 transition ${
                      on ? "ring-2 ring-accent" : "opacity-50 hover:opacity-100"
                    }`}
                  >
                    <Image src={p.src} alt={p.title} fill sizes="120px" className="object-cover" />
                    {on && (
                      <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-canvas">
                        <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                </form>
              </li>
            );
          })}
        </ul>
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
