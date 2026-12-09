import { navIndex, type NavItem } from "@/data/site";

// 子ページ上部の見出し
export default function PageHeader({ href, label, sub }: NavItem) {
  return (
    <header className="border-b border-line pb-10 pt-20 sm:pt-28">
      <p className="font-mono text-xs tracking-widest text-accent">
        {navIndex(href) && `${navIndex(href)} / `}
        {sub}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
        {label}
        <span className="text-accent">.</span>
      </h1>
    </header>
  );
}
