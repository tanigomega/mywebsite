import Link from "next/link";
import { navItems, siteName } from "@/data/site";
import { visibleLinks } from "@/data/links";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-[1fr_auto]">
        <div>
          <Link href="/" className="text-xl font-black">
            {siteName}
          </Link>
          <nav aria-label="フッターメニュー" className="mt-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="opacity-80 hover:text-pink hover:opacity-100">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {visibleLinks.length > 0 && (
          <ul className="flex flex-wrap items-start gap-2">
            {visibleLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border-2 border-white/30 px-4 py-1.5 text-sm font-bold hover:border-pink hover:text-pink"
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="border-t border-white/10 py-4 text-center font-mono text-xs opacity-60">
        © {new Date().getFullYear()} Keity / tanigomega
      </p>
    </footer>
  );
}
