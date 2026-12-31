"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

const LINKS = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#capabilities", label: "Services", id: "capabilities" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#journey", label: "Story", id: "journey" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { config } = useSiteData();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 flex items-center justify-between h-16">
        <a
          href="#home"
          className="inline-flex items-center gap-2 font-display font-extrabold text-sm tracking-[0.12em] uppercase text-fg"
        >
          <span className="w-2 h-2 bg-accent" aria-hidden />
          {config.brand.name}
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden text-fg p-1"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="hidden md:flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em]">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 transition-colors ${
                  isActive ? "text-fg" : "text-muted hover:text-fg-dim"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-3 right-3 bottom-0 h-[1px] bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
          <a
            href="#contact"
            className="ml-4 px-4 py-2 bg-accent text-accent-fg font-semibold hover:opacity-90 transition-opacity"
          >
            Hire Me
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-bg border-t border-b border-border overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-4 font-mono text-xs uppercase tracking-[0.2em]">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={active === link.id ? "text-accent" : "text-fg-dim hover:text-fg"}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex justify-center py-3 bg-accent text-accent-fg font-semibold"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
