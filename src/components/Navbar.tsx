"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "border-[#262626] bg-[#141414]/88 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.85)]"
            : "border-[#262626]/80 bg-[#141414]/65"
        }`}
      >
        {/* Left: Stylized Orange Square Logo ("R") */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-full pl-1 pr-2 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5500] text-base font-extrabold tracking-tight text-white shadow-[0_0_20px_rgba(255,85,0,0.45)] transition-transform duration-200 group-hover:scale-105">
            R
            <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-black/15 via-transparent to-white/25" />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline-block">
            Ramsagar Yadav
          </span>
        </a>

        {/* Center: Navigation Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Primary Orange CTA & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5500] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-4px_rgba(255,85,0,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff6a1f] hover:shadow-[0_0_28px_-2px_rgba(255,85,0,0.75)] sm:text-sm"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#262626] bg-[#0A0A0A]/80 text-[#A1A1AA] transition-colors hover:border-[#FF5500]/50 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#262626] bg-[#141414]/95 p-3 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5500]" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
