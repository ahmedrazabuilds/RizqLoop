"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/add", label: "Waste Add Karo" },
  { href: "/sources", label: "Sources" },
  { href: "/impact", label: "Impact" },
  { href: "/bijli-buddy", label: "Bijli Buddy" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-emerald-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-lg font-bold text-white shadow-sm">
                R
              </span>
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  Rizq<span className="text-emerald-600">Loop</span>
                </span>
                <p className="text-xs text-slate-500">
                  Karachi Waste-to-Energy &amp; Dignity System
                </p>
              </div>
            </Link>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200 sm:hidden">
              Karachi Pilot
            </span>
          </div>

          <nav
            aria-label="Main Navigation"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="border-t border-emerald-100 bg-emerald-950 px-4 py-2 text-center text-xs font-medium text-emerald-50 sm:text-sm">
        &ldquo;Bacha hua khana ghareeb ki plate mein nahi jayega — woh system
        mein ja kar bijli, gas aur khaad ban kar izzat ke sath wapas
        ayega.&rdquo;
      </div>
    </header>
  );
}
