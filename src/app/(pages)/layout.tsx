import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";

// TOP以外の子ページ共通：上にヘッダー、下にフッター
export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
