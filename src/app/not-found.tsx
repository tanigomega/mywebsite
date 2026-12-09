import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import BackLink from "@/components/ui/BackLink";

// ルートの layout にはヘッダーがないので、ここで付ける
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-grow px-6 py-32">
        <p className="font-mono text-xs tracking-widest text-accent">ERROR 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
          Page not found<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-muted">
          ページが見つかりませんでした。URLが変わったか、削除された可能性があります。
        </p>
        <div className="mt-12">
          <BackLink href="/" label="home" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
