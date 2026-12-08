"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, siteName } from "@/data/site";
import { colorClasses } from "@/components/ui/colors";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-pink bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={`${siteName} TOP`}
          className="text-xl font-black tracking-wide sm:text-2xl"
        >
          <span className="text-pink">K</span>
          <span className="text-aqua">e</span>
          <span className="text-sun">i</span>
          <span className="text-lilac">t</span>
          <span className="text-pink">y</span>
          <span>&apos;s homepage</span>
        </Link>

        {/* PC用ナビ */}
        <nav className="hidden md:block" aria-label="メインメニュー">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const c = colorClasses[item.color];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`group flex flex-col items-center rounded-xl px-3 py-1.5 transition-colors ${
                      active ? `${c.bg} ${c.onBg}` : c.hoverSoft
                    }`}
                  >
                    <span className="text-sm font-black tracking-wider">{item.label}</span>
                    <span
                      className={`text-[10px] font-bold ${active ? c.onBg : c.text}`}
                    >
                      {item.sub}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* スマホ用メニューボタン */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          className="rounded-full bg-pink p-2 text-white md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t-2 border-pink-soft bg-paper md:hidden">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 p-4">
            {navItems.map((item) => {
              const c = colorClasses[item.color];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex flex-col items-center rounded-2xl ${c.soft} py-3`}
                  >
                    <span className="font-black tracking-wider">{item.label}</span>
                    <span className={`text-xs font-bold ${c.text}`}>{item.sub}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
