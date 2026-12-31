"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Search,
  Megaphone,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

type HeroModeId = "build" | "rank" | "grow";

interface HeroMode {
  id: HeroModeId;
  label: string;
  icon: typeof Code2;
  eyebrow: string;
  accentClass: string;
  glowGradient: string;
  headlineTop: string;
  headlineGradient: string;
  sub: string;
  points: string[];
  ctaText: string;
  ctaHref: string;
  serviceParam: string;
}

const MODES: HeroMode[] = [
  {
    id: "build",
    label: "Build Websites & Apps",
    icon: Code2,
    eyebrow: "NEXT.JS · FULL-STACK · ADMIN CMS · MOBILE-READY",
    accentClass: "text-[#e9ff4f]",
    glowGradient:
      "radial-gradient(circle, rgba(233,255,79,0.28) 0%, rgba(56,189,248,0.14) 48%, transparent 72%)",
    headlineTop: "Websites & apps",
    headlineGradient: "built to stand out.",
    sub: "Fast, custom Next.js websites, portals, e-commerce stores, and encrypted admin panels — designed so every visitor instantly understands your business.",
    points: [
      "bytecores.in — Live institute portal & CodeLabs",
      "play.coderafroj.me — 371 MCQs & live quiz engine",
      "Mobile app-like UX & blazing page speed",
    ],
    ctaText: "Book a Project",
    ctaHref: "/book?service=Website%20%2F%20Web%20App",
    serviceParam: "Website / Web App",
  },
  {
    id: "rank",
    label: "Rank on Google (SEO)",
    icon: Search,
    eyebrow: "TECHNICAL SEO · LOCAL SEARCH · CORE WEB VITALS",
    accentClass: "text-[#67e8f9]",
    glowGradient:
      "radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(99,102,241,0.16) 48%, transparent 72%)",
    headlineTop: "Get found first",
    headlineGradient: "when buyers search.",
    sub: "Clean semantic architecture, rich JSON-LD schema, dynamic Open Graph images, and buyer-intent keyword targeting for Bareilly, India & worldwide.",
    points: [
      "Technical SEO & Core Web Vitals optimization",
      "Local Bareilly + Pan-India keyword architecture",
      "Rich schema & AI search visibility (GEO)",
    ],
    ctaText: "Start SEO Audit",
    ctaHref: "/book?service=SEO%20%26%20Google%20Ranking",
    serviceParam: "SEO & Google Ranking",
  },
  {
    id: "grow",
    label: "Meta & Google Ads",
    icon: Megaphone,
    eyebrow: "PERFORMANCE MARKETING · FUNNELS · LEAD GENERATION",
    accentClass: "text-[#fda4af]",
    glowGradient:
      "radial-gradient(circle, rgba(251,113,133,0.28) 0%, rgba(233,255,79,0.12) 48%, transparent 72%)",
    headlineTop: "Turn ad spend",
    headlineGradient: "into real customers.",
    sub: "ROI-focused Instagram, Facebook & Google Ads paired with bespoke landing pages, conversion tracking, and encrypted lead delivery straight to your inbox.",
    points: [
      "High-converting ad creatives & landing funnels",
      "Meta Pixel, Conversions API & Google tracking",
      "WhatsApp, call & encrypted order booking flow",
    ],
    ctaText: "Launch a Campaign",
    ctaHref: "/book?service=Google%20%26%20Meta%20Ads",
    serviceParam: "Google & Meta Ads",
  },
];

export default function Hero() {
  const { config } = useSiteData();
  const [activeId, setActiveId] = useState<HeroModeId>("build");
  const mode = MODES.find((m) => m.id === activeId) || MODES[0];

  return (
    <header
      id="home"
      className="relative min-h-[94svh] flex items-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-x-clip"
    >
      {/* Clean drifting gradient atmosphere (never distracting) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[1100px] h-[560px] rounded-full blur-[120px] transition-all duration-700"
        style={{ background: mode.glowGradient }}
      />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 md:px-8">
        {/* Top clean studio badge */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/[0.03] font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-fg-dim">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {config.hero.availabilityBadge}
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-muted">
            {config.brand.name} · BAREILLY, IN
          </span>
        </div>

        {/* Interactive clarity switcher */}
        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full border border-white/12 bg-white/[0.03] backdrop-blur-xl mb-9">
          {MODES.map((m) => {
            const Icon = m.icon;
            const active = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveId(m.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-xl sm:rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  active ? "text-[#050505] font-semibold" : "text-fg-dim hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-clean-mode"
                    className="absolute inset-0 rounded-xl sm:rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                  />
                )}
                <Icon size={13} className="relative z-10" />
                <span className="relative z-10">{m.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14 items-center"
          >
            {/* Left: Crystal clear typography */}
            <div>
              <p className={`font-mono text-[11px] uppercase tracking-[0.24em] mb-4 ${mode.accentClass}`}>
                {mode.eyebrow}
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.94] tracking-[-0.045em] text-white mb-6">
                {mode.headlineTop}
                <br />
                <span className="bg-gradient-to-r from-white via-[#e9ff4f] to-[#67e8f9] bg-clip-text text-transparent">
                  {mode.headlineGradient}
                </span>
              </h1>

              <p className="text-fg-dim text-base md:text-lg max-w-xl leading-relaxed mb-9">
                {mode.sub}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href={mode.ctaHref}
                  className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-accent text-accent-fg font-mono font-bold text-xs uppercase tracking-[0.18em] hover:scale-[1.02] active:scale-[0.98] transition-transform"
                >
                  <Sparkles size={14} />
                  {mode.ctaText}
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/18 text-white font-mono text-xs uppercase tracking-[0.18em] hover:border-white/50 transition-colors"
                >
                  View Showcase
                </a>
              </div>
            </div>

            {/* Right: Clean gradient glass card */}
            <div className="rounded-[28px] border border-white/14 bg-gradient-to-br from-white/[0.06] via-[#0c0c0c]/90 to-[#060606]/95 backdrop-blur-2xl p-7 md:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.65)] space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Why Codarafroj
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  Build · Rank · Grow
                </span>
              </div>

              <ul className="space-y-4">
                {mode.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm md:text-[15px] text-white/85">
                    <CheckCircle2 size={17} className="mt-0.5 text-accent flex-shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <Link
                  href="/about"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim hover:text-white transition-colors"
                >
                  About Afroj →
                </Link>
                <Link
                  href={mode.ctaHref}
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent hover:underline"
                >
                  Order in 60s ↗
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </header>
  );
}
