import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "RizqLoop — Karachi Food Waste to Energy & Dignity",
  description:
    "Karachi waste food management: Animal feed, Biogas, Bijli, Chulhay ki Gas aur Organic Fertilizer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f8faf8] text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
          RizqLoop Karachi • Khidmat (Food &amp; Welfare) + Bijli Buddy (Power at
          Home) • CodeStorm Hack Day Karachi
        </footer>
      </body>
    </html>
  );
}
