import Link from "next/link";
import { navItems, siteName } from "@/data/site";
import { visibleLinks } from "@/data/links";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-[1fr_auto]">
        <div>
          <Link href="/" className="text-lg font-semibold tracking-tight hover:text-accent">
            {siteName}
          </Link>
          <nav aria-label="フッターメニュー" className="mt-5">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted hover:text-accent">
                    {item.label.toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {visibleLinks.length > 0 && (
          <ul className="flex flex-wrap items-start gap-x-6 gap-y-2 font-mono text-xs">
            {visibleLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent"
                >
                  {l.name} ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="border-t border-line py-5 text-center font-mono text-[11px] text-muted">
        © {new Date().getFullYear()} Keity / tanigomega
      </p>
    </footer>
  );
}
