import ContactLink from "@/components/ui/ContactLink";

// 子ページのフッター（連絡先とコピーライト）
export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-6 font-mono text-[11px] text-muted">
        <p>© {new Date().getFullYear()} Keity / tanigomega</p>
        <ContactLink />
      </div>
    </footer>
  );
}
