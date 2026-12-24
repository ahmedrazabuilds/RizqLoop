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
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#14532d] to-[#16a34a] text-white shadow-md">
      <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-lg font-bold text-white ring-1 ring-white/30">
              R
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              RizqLoop
            </span>
          </Link>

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
                      ? "bg-white text-[#14532d] shadow-sm"
                      : "text-emerald-50 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
