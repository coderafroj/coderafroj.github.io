import type { Project } from "./types";

// Authentic flagship projects built by Codarafroj.
// Local screenshots in /public/projects/ are captured from live deployments.
// Any live projects added in /admin/dashboard automatically override/extend these.

export const seedProjects: Project[] = [
  {
    id: "flagship-bytecores",
    title: "ByteCore Computer Centre",
    description:
      "Full web platform & student portal gateway for an offline coding lab and IT institute in Bareilly (Nariyawal & Thiriya). Features animated SSH terminal hero, live batch urgency funnel, searchable graduates directory, fee/syllabus explorer, and CoderAfroj Arena integration.",
    tags: ["Next.js", "Portal System", "SEO", "Conversion Funnel"],
    category: "Live Platform",
    imageUrl: "/projects/bytecores.png",
    liveUrl: "https://bytecores.in",
    sourceUrl: "https://github.com/coderafroj",
    featured: true,
    order: 0,
    createdAt: 1735680000000,
    forSale: false,
  },
  {
    id: "flagship-play-codarafroj",
    title: "Codarafroj Play",
    description:
      "Free interactive MCQ practice, exam-readiness tracker, and live multiplayer quiz platform built for NIELIT O Level (371 free questions across 4 papers) and CCC exams — complete with shuffled timers, anti-cheat protections, cross-device progress sync, and AI quiz creation.",
    tags: ["Next.js", "Realtime Quiz", "AI Quizzes", "Firebase"],
    category: "Live Web App",
    imageUrl: "/projects/play-codarafroj.png",
    liveUrl: "https://play.coderafroj.me",
    sourceUrl: "https://github.com/coderafroj",
    featured: true,
    order: 1,
    createdAt: 1735650000000,
    forSale: false,
  },
  {
    id: "seed-growth-landing",
    title: "Ad-Ready Lead Funnel System",
    description:
      "High-converting landing architecture pre-wired for Google Ads, Meta Pixel events, encrypted AES-256-GCM lead capture, and instant admin inbox management — built to turn ad spend into real leads.",
    tags: ["Meta Ads", "Google Ads", "CRO", "Encrypted Inbox"],
    category: "Growth Build",
    imageUrl: "",
    sourceUrl: "https://github.com/coderafroj",
    featured: false,
    order: 2,
    createdAt: 1735550000000,
    forSale: true,
    price: "₹4,999",
  },
  {
    id: "seed-blinkit-ai",
    title: "Commerce & AI Automation Engine",
    description:
      "Modern storefront architecture pairing fast responsive UI with Python-driven AI automation, smart search, and streamlined order flow.",
    tags: ["Next.js", "Python", "AI Tools"],
    category: "Web + AI",
    imageUrl: "",
    sourceUrl: "https://github.com/coderafroj",
    featured: false,
    order: 3,
    createdAt: 1735500000000,
    forSale: true,
    price: "Starts at ₹7,999",
  },
];
