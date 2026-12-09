"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/site";
import Avatar from "@/components/ui/Avatar";

// 子ページのヘッダー：左にアイコンと名前、PCは横並びメニュー、スマホは≡
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
        >
          <Avatar size={34} />
          <span className="text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">
            {profile.name}
          </span>
        </Link>

        {/* PC用ナビ */}
        <nav className="hidden md:block" aria-label="メインメニュー">
          <ul className="flex items-center gap-7 font-mono text-[13px]">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-5 transition-colors ${
                      active ? "text-accent" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label.toLowerCase()}
                    {active && (
                      <span aria-hidden className="absolute inset-x-0 -bottom-px h-px bg-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
            {/* 管理画面だけは枠付きのボタンにして、ほかのページと区別する */}
            <li>
              <Link
                href="/admin"
                aria-current={isActive("/admin") ? "page" : undefined}
                className={`rounded border px-3 py-1.5 transition-colors ${
                  isActive("/admin")
                    ? "border-accent text-accent"
                    : "border-line text-muted hover:border-accent hover:text-accent"
                }`}
              >
                admin
              </Link>
            </li>
          </ul>
        </nav>

        {/* スマホ用メニューボタン */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          className="-mr-2 p-2 text-fg md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-line bg-canvas md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-2">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-baseline gap-4 py-4 ${
                    isActive(item.href) ? "text-accent" : "text-fg"
                  }`}
                >
                  <span className="text-lg font-semibold">{item.label}</span>
                  <span className="ml-auto text-xs text-muted">{item.sub}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-6xl px-6 pb-5 pt-1">
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className={`block rounded border py-2.5 text-center font-mono text-sm transition-colors ${
                isActive("/admin")
                  ? "border-accent text-accent"
                  : "border-line text-muted hover:border-accent hover:text-accent"
              }`}
            >
              admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
