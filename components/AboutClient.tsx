"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Terminal, ShieldCheck, Rocket, Cpu } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { SiteDataProvider, useSiteData } from "@/context/SiteDataContext";

const CHAPTERS = [
  {
    year: "2021",
    label: "Core Logic",
    title: "Started from scratch with C & C++",
    summary:
      "No expensive coaching, no paid bootcamp. Learned memory, loops, data structures, and how computers actually think by writing code every single night.",
    tags: ["C", "C++", "Problem Solving"],
  },
  {
    year: "2022",
    label: "OOP & Python",
    title: "Scaled into Java, Python & automation",
    summary:
      "Moved into object-oriented architecture, scripting, and building practical Python automation tools that replaced boring manual workflows.",
    tags: ["Java", "Python", "Automation"],
  },
  {
    year: "2023",
    label: "Full-Stack Web",
    title: "Shipped real web apps & SQL databases",
    summary:
      "Mastered HTML, CSS, JavaScript, React, routing, and relational databases — focusing on fast interfaces that work cleanly on cheap mobile phones too.",
    tags: ["JavaScript", "React", "SQL"],
  },
  {
    year: "2024",
    label: "Cloud & AI",
    title: "Next.js, Firebase, Admin CMS & AI tools",
    summary:
      "Built full custom control panels, auth systems, AI-assisted workflows, and started combining software engineering with real-world security practices.",
    tags: ["Next.js", "TypeScript", "Firebase", "AI"],
  },
  {
    year: "2025–26",
    label: "Live Ecosystem",
    title: "ByteCore, Codarafroj Play, Ads & SEO Studio",
    summary:
      "Launched production platforms like bytecores.in and play.coderafroj.me while helping businesses win with both high-speed websites and ROI-driven Google/Meta Ads & SEO.",
    tags: ["bytecores.in", "play.coderafroj.me", "Meta & Google Ads", "Technical SEO"],
  },
];

const PRINCIPLES = [
  {
    icon: Terminal,
    title: "Think Before Coding",
    text: "Understand the real business goal first — who will buy, what they search, and what makes them click.",
  },
  {
    icon: Rocket,
    title: "Speed Over Bloat",
    text: "Fast mobile-first Next.js experiences that feel like native apps and pass Core Web Vitals.",
  },
  {
    icon: ShieldCheck,
    title: "Security Built In",
    text: "Strict auth rules, validated APIs, CSP headers, and AES-256-GCM encryption for private lead data.",
  },
  {
    icon: Cpu,
    title: "Zero Template Look",
    text: "Every flagship gets its own art direction, custom motion choreography, and memorable personality.",
  },
];

function AboutContent() {
  const { config } = useSiteData();
  const [chapterIdx, setChapterIdx] = useState(CHAPTERS.length - 1);
  const chapter = CHAPTERS[chapterIdx];

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />

      <main className="pt-28 md:pt-36 pb-20 px-4 md:px-8 max-w-[1440px] mx-auto space-y-20 md:space-y-28">
        {/* Editorial Hero */}
        <section className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-end border-b border-border pb-14">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-accent mb-5">
              ↳ About The Builder · Bareilly, India
            </span>
            <h1 className="font-display font-extrabold text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.9] tracking-[-0.05em] mb-6">
              Afroj Ahmad
              <br />
              <span className="italic font-light text-fg-dim">aka Codarafroj.</span>
            </h1>
            <p className="text-fg-dim text-base md:text-lg max-w-2xl leading-relaxed">
              100% self-taught full-stack developer, BCA scholar, and digital growth builder.
              I don&apos;t just write code that compiles — I build sharp, memorable websites,
              interactive platforms, and growth engines (SEO + Google Ads + Meta Ads) that
              bring real people and real revenue.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/15 bg-[#0e0e0e] p-6 md:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Snapshot
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Active
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-5">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">
                  Origin
                </dt>
                <dd className="font-display font-bold text-lg text-fg">Bareilly, IN</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">
                  Degree
                </dt>
                <dd className="font-display font-bold text-lg text-fg">BCA</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">
                  Coaching
                </dt>
                <dd className="font-display font-bold text-lg text-accent">0 Classes</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">
                  Focus
                </dt>
                <dd className="font-display font-bold text-lg text-fg">Web + Growth</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Interactive Year Scrubber (edesigninteractive.com inspired!) */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent block mb-2">
                ↳ 01 / Interactive Timeline
              </span>
              <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.04em]">
                Scrub through the journey.
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Tap any year to explore
            </p>
          </div>

          <div className="rounded-[28px] border border-border bg-[#0c0c0c] overflow-hidden">
            {/* Year pills bar */}
            <div className="flex overflow-x-auto border-b border-border p-2 gap-1.5">
              {CHAPTERS.map((c, idx) => {
                const active = idx === chapterIdx;
                return (
                  <button
                    key={c.year}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className={`relative px-5 py-3 rounded-2xl font-mono text-xs uppercase tracking-[0.16em] whitespace-nowrap cursor-pointer transition-colors ${
                      active ? "text-accent-fg font-bold" : "text-fg-dim hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-year-pill"
                        className="absolute inset-0 rounded-2xl bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{c.year}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.year}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="p-6 md:p-12 grid md:grid-cols-[auto_1fr] gap-6 md:gap-12 items-start"
              >
                <div className="font-display font-extrabold text-[clamp(3.2rem,8vw,6.5rem)] leading-none tracking-[-0.05em] text-outline-accent select-none">
                  {chapter.year}
                </div>
                <div className="space-y-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                    {chapter.label}
                  </span>
                  <h3 className="font-display font-bold text-2xl md:text-4xl tracking-[-0.03em] text-fg">
                    {chapter.title}
                  </h3>
                  <p className="text-fg-dim text-sm md:text-base leading-relaxed max-w-2xl">
                    {chapter.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {chapter.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-border text-fg-dim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Live Ecosystem Spotlight */}
        <section>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent block mb-2">
            ↳ 02 / Real Shipped Platforms
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.04em] mb-8">
            Not mockups. Live products.
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="https://bytecores.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-[26px] border border-[#d3defc] bg-[#eef3ff] text-[#0c1527]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/bytecores.png"
                alt="ByteCore Computer Centre website"
                className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-2xl">bytecores.in</h3>
                  <p className="text-sm text-[#32415c]">
                    Institute platform, portals, CodeLabs & graduates directory
                  </p>
                </div>
                <ArrowUpRight size={20} className="text-[#1d4ed8] flex-shrink-0" />
              </div>
            </a>

            <a
              href="https://play.coderafroj.me"
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-[26px] border border-emerald-400/25 bg-[#0a1210] text-[#f3f6f4]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/play-codarafroj.png"
                alt="Codarafroj Play quiz app"
                className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-2xl">play.coderafroj.me</h3>
                  <p className="text-sm text-white/70">
                    371 free O Level & CCC MCQs, live multiplayer & AI quizzes
                  </p>
                </div>
                <ArrowUpRight size={20} className="text-emerald-400 flex-shrink-0" />
              </div>
            </a>
          </div>
        </section>

        {/* How I Build */}
        <section>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent block mb-2">
            ↳ 03 / Operating System
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.04em] mb-8">
            How every project gets built.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="p-6 md:p-7 border-r border-b border-border bg-bg space-y-5"
              >
                <Icon size={22} className="text-accent" />
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">{title}</h3>
                  <p className="text-sm text-fg-dim leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-[32px] bg-accent text-accent-fg p-8 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] mb-3">
              <Sparkles size={12} /> Ready to work together?
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-[-0.04em] leading-[0.95]">
              Let&apos;s build something people talk about.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#050505] text-white font-mono font-semibold text-xs uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
            >
              Start a Project <ArrowUpRight size={15} />
            </Link>
            <a
              href={`mailto:${encodeURIComponent(config.contact.email)}`}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#050505]/30 font-mono font-semibold text-xs uppercase tracking-[0.18em] hover:bg-[#050505]/10 transition-colors"
            >
              Email Directly
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function AboutClient() {
  return (
    <SiteDataProvider>
      <AboutContent />
    </SiteDataProvider>
  );
}
