import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "RizqLoop — Karachi Food Waste to Energy & Dignity",
  description:
    "Circular waste-to-energy platform for Karachi: Animal Feed, Biogas Electricity, Cooking Gas, and Organic Fertilizer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-gradient-to-br from-[#f0fdf4] via-[#f7fee7]/40 to-[#ecfdf5] text-slate-900">
        <Sidebar />
        <div className="flex min-h-screen flex-col lg:pl-64">
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
            {children}
          </main>
          <footer className="border-t border-emerald-200/70 bg-white/70 px-6 py-4 text-center text-xs text-slate-500 backdrop-blur-xs">
            RizqLoop Karachi • Khidmat (Food &amp; Welfare) + Bijli Buddy (Power
            at Home) • CodeStorm Hack Day Karachi
          </footer>
        </div>
      </body>
    </html>
  );
}
