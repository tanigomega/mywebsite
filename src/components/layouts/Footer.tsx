// 子ページのフッター（コピーライトだけ）
export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <p className="py-6 text-center font-mono text-[11px] text-muted">
        © {new Date().getFullYear()} Keity / tanigomega
      </p>
    </footer>
  );
}
