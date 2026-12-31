import type { Project } from "./types";

// Fallback builds shown before Firestore has live documents (or when Firebase
// env vars aren't configured yet). Replace/manage everything from /admin/dashboard.
// imageUrl left blank gracefully renders the editorial monochrome poster frame.

export const seedProjects: Project[] = [
  {
    id: "seed-blinkit-ai",
    title: "Blinkit Clone & AI Engine",
    description:
      "A high-speed commerce architecture pairing a clean storefront with Python-driven AI automation, smart search, and seamless cart-to-order flow.",
    tags: ["Next.js", "Python", "AI Automation"],
    category: "Web + AI",
    imageUrl: "",
    sourceUrl: "https://github.com/coderafroj",
    featured: true,
    order: 0,
    createdAt: 1735600000000,
    forSale: true,
    price: "Starts at ₹7,999",
  },
  {
    id: "seed-evigo",
    title: "Evigo.in",
    description:
      "Full-stack web platform demonstrating structured routing, SQL-backed data management, SEO-clean layout, and responsive performance.",
    tags: ["MERN Stack", "SQL", "SEO"],
    category: "Full-Stack",
    imageUrl: "",
    sourceUrl: "https://github.com/coderafroj",
    featured: false,
    order: 1,
    createdAt: 1735500000000,
    forSale: false,
  },
  {
    id: "seed-growth-landing",
    title: "Ad-Ready Lead Funnel System",
    description:
      "Conversion-focused landing architecture wired for Google Ads, Meta Pixel events, encrypted lead capture, and instant admin inbox management.",
    tags: ["Meta Ads", "Google Ads", "CRO"],
    category: "Growth System",
    imageUrl: "",
    sourceUrl: "https://github.com/coderafroj",
    featured: false,
    order: 2,
    createdAt: 1735400000000,
    forSale: true,
    price: "₹4,999",
  },
  {
    id: "seed-profile-card",
    title: "Interactive Profile System",
    description:
      "Ultra-light interactive digital identity component built with pure HTML, CSS, and vanilla JS — zero heavy framework overhead.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "UI Build",
    imageUrl: "https://i.postimg.cc/C5txzdTX/Screenshot-20250518-194303-3.png",
    sourceUrl: "https://github.com/coderafroj",
    featured: false,
    order: 3,
    createdAt: 1735300000000,
    forSale: true,
    price: "₹1,499",
  },
];
