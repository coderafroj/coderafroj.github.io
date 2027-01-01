"use client";

import Link from "next/link";
import { useSiteData } from "@/context/SiteDataContext";

export default function Footer() {
  const { config } = useSiteData();

  return (
    <footer className="border-t border-border py-8 pb-28 md:pb-8 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {config.brand.name}. {config.footerText}
        </p>
        <div className="flex items-center gap-5">
          <Link href="/about" className="hover:text-accent transition-colors">
            About
          </Link>
          <a href="#home" className="hover:text-accent transition-colors">
            Top ↑
          </a>
          <Link href="/admin" className="hover:text-accent transition-colors">
            Control Panel
          </Link>
        </div>
      </div>
    </footer>
  );
}
