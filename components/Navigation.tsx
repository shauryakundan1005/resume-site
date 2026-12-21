"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { SITE_META } from "@/lib/data";

const NAV_ITEMS = [
  { label: "ABOUT", href: "#about", index: "01" },
  { label: "EXPERIENCE", href: "#experience", index: "02" },
  { label: "WORK", href: "#work", index: "03" },
  { label: "CONTACT", href: "#contact", index: "04" },
];

const DRAWER_ITEMS = [
  { label: "PROLOGUE", href: "#hero", index: "00", note: "00:00 — 00:10 Portrait" },
  { label: "ABOUT", href: "#about", index: "01", note: "Philosophy & Practice" },
  { label: "EXPERIENCE", href: "#experience", index: "02", note: "DRDO & Academic Record" },
  { label: "SELECTED WORK", href: "#work", index: "03", note: "04 Commissioned Builds" },
  { label: "EXPERTISE", href: "#expertise", index: "04", note: "Systems & Intelligence" },
  { label: "CONTACT", href: "#contact", index: "05", note: "Inquiries & Links" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    if (href === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.06] bg-[#050505]/85 backdrop-blur-md"
            : "bg-gradient-to-b from-[#050505]/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between px-5 py-5 md:px-10 md:py-7">
          {/* Top-Left Brand Signature */}
          <button
            type="button"
            onClick={() => handleNavigate("#hero")}
            data-cursor="TOP"
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5] transition-transform duration-300 group-hover:scale-150" />
            <span className="font-grotesk text-[11px] font-medium tracking-[0.26em] text-[#F5F5F5] uppercase md:text-xs">
              {SITE_META.mark}
            </span>
          </button>

          {/* Top-Right Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-6 md:gap-9"
          >
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="editorial-menu-drawer"
              data-cursor={menuOpen ? "CLOSE" : "MENU"}
              className="group relative flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.24em] text-[#F5F5F5] uppercase transition-colors hover:text-white"
            >
              <span className="inline-block h-[1px] w-4 bg-[#A3A3A3] transition-all duration-300 group-hover:w-6 group-hover:bg-white" />
              <span>MENU</span>
            </button>

            <div className="hidden items-center gap-7 md:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="group relative font-mono-tech text-[11px] tracking-[0.22em] text-[#A3A3A3] uppercase transition-colors duration-300 hover:text-[#F5F5F5]"
                >
                  <span>{item.label}</span>
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#F5F5F5] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          </nav>
        </div>
      </header>

      {/* Fullscreen Luxury Editorial Menu Overlay */}
      <div
        id="editorial-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site Navigation Drawer"
        className={`fixed inset-0 z-[70] flex flex-col justify-between bg-[#050505]/98 px-6 py-7 backdrop-blur-md transition-all duration-500 md:px-12 md:py-10 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <span className="font-grotesk text-xs tracking-[0.26em] text-[#F5F5F5] uppercase">
            {SITE_META.mark}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            data-cursor="CLOSE"
            className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.22em] text-[#A3A3A3] uppercase transition-colors hover:text-white"
          >
            <span>CLOSE</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-auto grid grid-cols-1 gap-4 py-8 md:gap-5">
          {DRAWER_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.href);
              }}
              className="group flex flex-col justify-between border-b border-white/10 py-3 transition-colors duration-300 hover:border-white/40 md:flex-row md:items-baseline md:py-4"
            >
              <div className="flex items-baseline gap-5 md:gap-8">
                <span className="font-mono-tech text-xs tracking-[0.2em] text-[#666666] transition-colors group-hover:text-[#F5F5F5]">
                  {item.index}
                </span>
                <span className="font-editorial text-4xl font-light tracking-tight text-[#D4D4D4] transition-all duration-300 group-hover:translate-x-3 group-hover:italic group-hover:text-white sm:text-5xl md:text-6xl">
                  {item.label}
                </span>
              </div>
              <span className="mt-1 pl-9 font-mono-tech text-[11px] tracking-[0.18em] text-[#666666] uppercase transition-colors group-hover:text-[#A3A3A3] md:mt-0 md:pl-0">
                {item.note}
              </span>
            </a>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 font-mono-tech text-[11px] tracking-[0.2em] text-[#737373] uppercase md:flex-row md:items-center">
          <span>{SITE_META.location}</span>
          <div className="flex items-center gap-6">
            <a
              href={SITE_META.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 transition-colors hover:text-white"
            >
              GITHUB <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={SITE_META.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 transition-colors hover:text-white"
            >
              LINKEDIN <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${SITE_META.email}`}
              className="flex items-center gap-1 transition-colors hover:text-white"
            >
              EMAIL <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
