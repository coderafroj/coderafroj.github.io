"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, User, Sparkles, Send } from "lucide-react";

const TABS = [
  { href: "/", label: "Home", icon: Home, match: (p: string, h: string) => p === "/" && (h === "home" || h === "") },
  { href: "/#work", label: "Work", icon: Briefcase, match: (p: string, h: string) => p === "/" && h === "work" },
  { href: "/about", label: "About", icon: User, match: (p: string) => p === "/about" },
  { href: "/#capabilities", label: "Services", icon: Sparkles, match: (p: string, h: string) => p === "/" && h === "capabilities" },
  { href: "/book", label: "Order", icon: Send, match: (p: string) => p === "/book" },
];

/**
 * Native-app-feel floating bottom tab dock on mobile viewports (< md).
 * Respects iOS/Android safe-area-inset-bottom with smooth layoutId active indicator.
 */
export default function MobileAppBar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["home", "work", "capabilities", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/book")) return null;

  return (
    <nav
      aria-label="Mobile app navigation"
      className="md:hidden fixed bottom-3 left-3 right-3 z-50 safe-bottom"
    >
      <div className="mx-auto max-w-md flex items-center justify-between px-1.5 py-1.5 rounded-2xl bg-[#0b0b0b]/92 backdrop-blur-xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
        {TABS.map((tab) => {
          const isActive = tab.match(pathname, activeSection);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => {
                if (tab.href.startsWith("/#")) {
                  setActiveSection(tab.href.slice(2));
                } else if (tab.href === "/") {
                  setActiveSection("home");
                }
              }}
              className={`relative flex-1 flex flex-col items-center justify-center gap-0.5 py-2 rounded-xl transition-colors ${
                isActive ? "text-accent-fg" : "text-fg-dim active:scale-95"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-tab-active"
                  className="absolute inset-0 rounded-xl bg-accent"
                  transition={{ type: "spring", stiffness: 460, damping: 34 }}
                />
              )}
              <Icon size={17} strokeWidth={isActive ? 2.4 : 1.8} className="relative z-10" />
              <span className="relative z-10 font-mono text-[9px] font-semibold uppercase tracking-wider">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
