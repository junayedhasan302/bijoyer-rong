"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";
import { Menu, X, Sun, Moon, Palette, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "হোম" },
  { href: "/templates", label: "টেমপ্লেট" },
  { href: "/studio", label: "ডিজাইন স্টুডিও" },
  { href: "/infographics", label: "ইনফোগ্রাফিক" },
  { href: "/history", label: "ইতিহাস" },
  { href: "/wishes", label: "শুভেচ্ছা ও বাণী" },
  { href: "/about", label: "পরিচিতি" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D32] rounded-lg"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-[#006A4E] shadow-sm overflow-hidden">
            <span className="h-4 w-4 rounded-full bg-[#E11D32] transition-transform duration-300 group-hover:scale-110" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display-bn text-lg font-bold tracking-tight text-[var(--text-primary)]">
              বিজয়ের রঙে
            </span>
            <span className="font-sans-en text-[10px] font-medium uppercase tracking-[0.18em] text-[#D6AD60]">
              Bijoyer Rong • 1971
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="প্রধান নেভিগেশন" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#006A4E]/15 text-[#006A4E] dark:text-[#D6AD60] dark:bg-[#006A4E]/30"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[#006A4E]/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "লাইট থিম চালু করুন" : "ডার্ক থিম চালু করুন"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[#D6AD60] transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-[#D6AD60]" /> : <Moon className="h-4 w-4 text-[#006A4E]" />}
          </button>

          <Link
            href="/studio"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#E11D32] px-4 py-2 text-sm font-semibold text-[#FFFDF7] shadow-sm hover:bg-[#c81629] transition-colors"
          >
            <Palette className="h-4 w-4" />
            <span>কার্ড তৈরি করুন</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="মেনু খুলুন বা বন্ধ করুন"
            aria-expanded={mobileOpen}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  active
                    ? "bg-[#006A4E]/20 text-[#006A4E] dark:text-[#D6AD60]"
                    : "text-[var(--text-secondary)] hover:bg-[#006A4E]/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/studio"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#E11D32] px-4 py-2.5 text-sm font-semibold text-[#FFFDF7]"
          >
            <Sparkles className="h-4 w-4" />
            <span>নিজের বিজয় কার্ড তৈরি করুন</span>
          </Link>
        </div>
      )}
    </header>
  );
}
