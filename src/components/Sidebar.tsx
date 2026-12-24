"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Flame,
  GitBranch,
  LayoutDashboard,
  Leaf,
  Lightbulb,
  Menu,
  PlusCircle,
  TrendingUp,
  Wheat,
  X,
  Zap,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/add", label: "Give Waste", icon: PlusCircle },
  { href: "/animal-feed", label: "Animal Feed", icon: Wheat },
  { href: "/electricity", label: "Electricity", icon: Zap },
  { href: "/cooking-gas", label: "Cooking Gas", icon: Flame },
  { href: "/fertilizer", label: "Fertilizer", icon: Leaf },
  { href: "/where-my-waste-went", label: "Where My Waste Went", icon: GitBranch },
  { href: "/impact", label: "Impact", icon: TrendingUp },
  { href: "/sources", label: "Sources", icon: Building2 },
  { href: "/bijli-buddy", label: "Bijli Buddy", icon: Lightbulb },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#15a249] via-[#15803d] to-[#14532d] text-white">
      {/* Full-Width Seamless Brand Header */}
      <Link
        href="/"
        onClick={onNavigate}
        className="block w-full shrink-0 bg-[#14532d]"
      >
        <Image
          src="/logo-green.png"
          alt="RizqLoop — Turn Waste into Wealth"
          width={1536}
          height={1024}
          priority
          className="block h-auto w-full object-contain"
        />
      </Link>

      {/* Navigation Links */}
      <nav
        aria-label="Sidebar Navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-3"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white font-semibold text-[#14532d] shadow-md"
                  : "text-emerald-50/95 hover:translate-x-1 hover:bg-white/12 hover:text-white"
              }`}
            >
              <Icon
                className={`h-4.5 w-4.5 shrink-0 transition-transform duration-200 ${
                  isActive
                    ? "text-[#15803d]"
                    : "text-emerald-100 group-hover:scale-110 group-hover:text-white"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Pilot Badge */}
      <div className="border-t border-white/15 p-4">
        <div className="rounded-2xl bg-white/10 p-3.5 text-xs text-emerald-50 ring-1 ring-white/15">
          <p className="font-semibold text-white">Karachi Pilot Active</p>
          <p className="mt-0.5 text-[11px] text-emerald-100/85">
            Dignity-first food waste circular economy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-gradient-to-r from-[#14532d] via-[#15803d] to-[#15a249] px-4 py-2 text-white shadow-md lg:hidden">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/logo-green.png"
            alt="RizqLoop"
            width={1536}
            height={1024}
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:shadow-xl">
        <SidebarContent />
      </aside>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed inset-y-0 left-0 z-50 w-72 shadow-2xl lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="absolute right-3 top-3 z-10 rounded-lg bg-black/25 p-1.5 text-white hover:bg-black/40"
              >
                <X className="h-5 w-5" />
              </button>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
