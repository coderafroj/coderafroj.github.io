"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

const DESKTOP_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#capabilities", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const OVERLAY_LINKS = [
  { index: "01", href: "/", label: "Studio Home", sub: "Interactive showcase & capabilities" },
  { index: "02", href: "/#work", label: "Selected Work", sub: "ByteCore, Play & live builds" },
  { index: "03", href: "/about", label: "About Afroj", sub: "Self-taught story, timeline & ethos" },
  { index: "04", href: "/#capabilities", label: "Web, Ads & SEO", sub: "Engineering + measurable growth" },
  { index: "05", href: "/book", label: "Book a Project", sub: "Interactive 60-second order studio" },
];

/**
 * Adaptive minimal header inspired by edesigninteractive.com:
 * - Clean brand mark left, floating pill nav center (desktop),
 * - Iconic 3-dot trigger opening a frosted full-screen navigation overlay.
 */
export default function Navbar() {
  const { config } = useSiteData();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
          {/* Left brand badge */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-bg/75 backdrop-blur-xl border border-white/12 font-display font-extrabold text-xs tracking-[0.14em] uppercase text-fg hover:border-accent/60 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden />
            {config.brand.name}
          </Link>

          {/* Center floating glass pill nav (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-bg/75 backdrop-blur-xl border border-white/12 font-mono text-[11px] uppercase tracking-[0.16em]"
          >
            {DESKTOP_LINKS.map((link) => {
              const active = link.href === "/about" && pathname === "/about";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full transition-colors ${
                    active
                      ? "bg-accent text-accent-fg font-semibold"
                      : "text-fg-dim hover:text-fg hover:bg-white/6"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions: Hire CTA + 3-dot frosted overlay button */}
          <div className="flex items-center gap-2">
            <Link
              href="/book"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-accent-fg font-mono font-semibold text-[11px] uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
            >
              Book Project
              <ArrowUpRight size={13} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full navigation menu"
              className="w-10 h-10 rounded-full bg-bg/80 backdrop-blur-xl border border-white/15 flex items-center justify-center gap-1 hover:border-accent transition-colors"
            >
              <span className="w-1 h-1 rounded-full bg-fg" />
              <span className="w-1 h-1 rounded-full bg-accent" />
              <span className="w-1 h-1 rounded-full bg-fg" />
            </button>
          </div>
        </div>
      </header>

      {/* Frosted full-screen navigation overlay (edesigninteractive.com-inspired) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[80] bg-[#050505]/92 backdrop-blur-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 py-5 flex items-center justify-between border-b border-border">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
                ↳ Navigation · {config.brand.name}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full bg-accent text-accent-fg flex items-center justify-center hover:scale-105 transition-transform"
              >
                <X size={20} strokeWidth={2.4} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto max-w-[1440px] w-full mx-auto px-5 md:px-10 py-8 flex flex-col justify-center gap-2">
              {OVERLAY_LINKS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-4 md:py-5 border-b border-border hover:border-accent transition-colors"
                  >
                    <div className="flex items-baseline gap-4 md:gap-8">
                      <span className="font-mono text-xs text-accent">{item.index}</span>
                      <span className="font-display font-bold text-[clamp(2rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.04em] text-fg group-hover:text-accent transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted group-hover:text-fg-dim sm:text-right pl-8 sm:pl-0">
                      {item.sub}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="max-w-[1440px] w-full mx-auto px-5 md:px-10 py-6 border-t border-border flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>{config.contact.email} · {config.contact.location}</span>
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="text-fg-dim hover:text-accent transition-colors"
              >
                Admin Control Panel →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
