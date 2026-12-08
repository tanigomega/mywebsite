import BackLink from "@/components/ui/BackLink";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-7xl font-black text-pink">404</p>
      <h1 className="mt-4 text-xl font-black">ページが見つかりませんでした</h1>
      <p className="mt-2 text-sm text-ink-soft">URLが変わったか、削除された可能性があります。</p>
      <div className="mt-10">
        <BackLink href="/" label="TOPへもどる" />
      </div>
    </div>
  );
}
