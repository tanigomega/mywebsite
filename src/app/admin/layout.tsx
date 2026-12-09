import type { Metadata } from "next";
import Header from "@/components/layouts/Header";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false }, // 検索結果に出さない
};

// 管理画面：子ページと同じヘッダーを付ける
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-12">{children}</main>
    </div>
  );
}
