import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import type { SiteConfig } from "./types";

const CONFIG_COLLECTION = "siteConfig";
const CONFIG_DOC_ID = "main";

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brand: {
    name: "CODARAFROJ",
    shortMark: "CA",
    tagline: "WEB ENGINEERING, PAID ADS, SEO & DIGITAL GROWTH — BUILT FROM SCRATCH.",
    flipEnabled: false,
    flipIntervalMs: 420,
    accentPreset: "mono",
    creatorsLabel: "CODARAFROJ STUDIO",
  },
  hero: {
    availabilityBadge: "Available for Web, Ads & SEO projects",
    headlineLine1: "Websites that rank,",
    headlineAccent: "ads that convert,",
    headlineLine2: "systems that scale.",
    bio: "I'm Afroj Ahmad (Codarafroj) — a 100% self-taught full-stack developer and digital growth builder. I engineer high-speed Next.js websites, run ROI-focused Meta & Google Ads, handle technical SEO, and build custom admin panels so your business runs without friction.",
    buildTags: [
      "Next.js Web Apps",
      "SEO & Ranking",
      "Google & Meta Ads",
      "Admin Panels",
      "E-commerce",
      "AI Automation",
    ],
    primaryCtaLabel: "Explore Work",
    primaryCtaHref: "#work",
    secondaryCtaLabel: "Book a Project",
    secondaryCtaHref: "#contact",
    terminalTitle: "studio — codarafroj",
    terminalLines: [
      { prompt: "~$", text: "whoami" },
      { prompt: ">", text: "afroj_ahmad — codarafroj" },
      { prompt: "~$", text: "cat services.txt" },
      { prompt: ">", text: "full-stack web · seo · meta/google ads · ai" },
      { prompt: "~$", text: "ls ./promise" },
      { prompt: ">", text: "fast. secure. rank-ready. conversion-first.", highlight: true },
    ],
    miniStats: [
      { value: "100%", label: "Self-Taught" },
      { value: "360°", label: "Web + Growth" },
      { value: "0", label: "Fluff" },
    ],
  },
  marqueeItems: [
    "NEXT.JS",
    "FULL-STACK WEB",
    "TECHNICAL SEO",
    "GOOGLE ADS",
    "META ADS",
    "DIGITAL MARKETING",
    "E-COMMERCE",
    "ADMIN SYSTEMS",
    "AI TOOLS",
    "PYTHON",
    "TYPESCRIPT",
    "FIREBASE",
  ],
  stats: [
    { id: "s1", value: 4, suffix: "+", label: "Core Disciplines" },
    { id: "s2", value: 3, suffix: "+", label: "Shipped Builds", useLiveProjectCount: true },
    { id: "s3", value: 100, suffix: "%", label: "Self-Taught & Hands-On" },
    { id: "s4", value: 24, suffix: "h", label: "Typical Response Time" },
  ],
  servicesSection: {
    index: "01",
    eyebrow: "Capabilities",
    title: "Build the site.",
    titleAccent: "Bring the traffic.",
    subtitle:
      "Most devs stop at launch. I handle both the engineering and the growth — web apps, search ranking, and paid acquisition under one roof.",
  },
  services: [
    {
      id: "srv-web",
      index: "01",
      icon: "Globe",
      category: "Engineering",
      title: "Web Apps & Websites",
      description:
        "Custom Next.js, React, and full-stack websites engineered for speed, mobile sharpness, and zero-bloat UX — from landing pages to SaaS dashboards.",
      ctaLabel: "Build My Site",
      ctaHref: "#contact",
      tags: ["Next.js", "TypeScript", "Tailwind"],
      featured: true,
    },
    {
      id: "srv-ads",
      index: "02",
      icon: "Megaphone",
      category: "Acquisition",
      title: "Google & Meta Ads",
      description:
        "Conversion-tracked search, display, Instagram, and Facebook ad campaigns structured for real leads and measurable ROAS — not vanity clicks.",
      ctaLabel: "Launch Ads",
      ctaHref: "#contact",
      tags: ["Meta Ads", "Google Ads", "Pixel / CAPI"],
    },
    {
      id: "srv-seo",
      index: "03",
      icon: "Search",
      category: "Organic Growth",
      title: "SEO & Search Ranking",
      description:
        "Technical SEO, Core Web Vitals, schema markup, keyword mapping, and on-page architecture so buyers actually find your brand on Google.",
      ctaLabel: "Rank Higher",
      ctaHref: "#contact",
      tags: ["Technical SEO", "Schema", "Analytics"],
    },
    {
      id: "srv-marketing",
      index: "04",
      icon: "TrendingUp",
      category: "Growth",
      title: "Digital Marketing",
      description:
        "End-to-end funnel strategy, landing page CRO, retargeting loops, WhatsApp/email lead capture, and monthly performance reporting.",
      ctaLabel: "Scale Growth",
      ctaHref: "#contact",
      tags: ["Funnels", "CRO", "Retargeting"],
    },
    {
      id: "srv-admin",
      index: "05",
      icon: "LayoutDashboard",
      category: "Systems",
      title: "Custom Admin Panels",
      description:
        "Secure CMS dashboards that let you edit text, upload images, manage products, and view encrypted leads — no coding required.",
      ctaLabel: "See Control Panel",
      ctaHref: "#contact",
      tags: ["CMS", "Auth", "Firestore"],
    },
    {
      id: "srv-ai",
      index: "06",
      icon: "Sparkles",
      category: "Automation",
      title: "AI & Automation",
      description:
        "Practical AI workflows, Python scripts, smart search, and automated lead pipelines that remove repetitive manual work.",
      ctaLabel: "Automate It",
      ctaHref: "#contact",
      tags: ["Python", "APIs", "AI"],
    },
  ],
  projectsSection: {
    index: "02",
    eyebrow: "Selected Work",
    title: "Shipped builds",
    titleAccent: "& ready products.",
    subtitle:
      "Production projects and ready-to-deploy builds. Live from the database — updated directly from the Codarafroj control panel.",
  },
  journeySection: {
    index: "03",
    eyebrow: "The Story",
    title: "Built without",
    titleAccent: "shortcuts.",
    intro:
      "No expensive coaching, no copy-paste templates. Everything here came from reading docs, shipping real builds, breaking things, fixing them, and studying how real businesses win online.",
  },
  journey: [
    {
      id: "j1",
      role: "Now · Full-Stack + Growth",
      title: "Codarafroj Digital Studio",
      text: "Combining Next.js engineering, technical SEO, and Google/Meta Ads so clients get both a sharp website and real customers arriving on it.",
    },
    {
      id: "j2",
      role: "Academic Track",
      title: "Bachelor of Computer Applications (BCA)",
      text: "Strengthening computer science fundamentals while building live client apps, admin systems, and AI-integrated tools every week.",
    },
    {
      id: "j3",
      role: "The Foundation",
      title: "100% Self-Taught Programmer",
      text: "Started with core logic in C & C++, moved into OOP with Java and Python, then mastered React, Next.js, SQL, Firebase, security, and performance.",
    },
  ],
  contact: {
    index: "04",
    eyebrow: "Partnerships",
    title: "Let's build",
    titleAccent: "& grow it.",
    subtitle:
      "Need a high-converting website, Google/Meta ads, SEO ranking, or a custom web app? Send a message — stored encrypted and delivered straight to my inbox.",
    email: "codarafroj@gmail.com",
    location: "India · Working Worldwide",
    responseTime: "Replies within 24 hours",
    socials: [
      { id: "soc-gh", platform: "github", label: "GitHub", url: "https://github.com/coderafroj" },
      {
        id: "soc-li",
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/afroj-ahmad-6a626729a",
      },
      { id: "soc-x", platform: "x", label: "X / Twitter", url: "https://x.com/codarafroj" },
    ],
  },
  seo: {
    title: "Codarafroj — Web Development, SEO, Google & Meta Ads",
    description:
      "Codarafroj (Afroj Ahmad) builds high-speed Next.js websites, custom admin panels, AI tools, and runs ROI-focused SEO, Google Ads, Meta Ads, and digital marketing.",
    keywords: [
      "Codarafroj",
      "Afroj Ahmad",
      "Next.js developer India",
      "full stack web developer",
      "digital marketing agency India",
      "SEO specialist",
      "Google Ads expert",
      "Meta Ads expert",
      "Facebook Instagram ads",
      "website development and SEO",
      "custom admin panel developer",
      "e-commerce website developer",
      "AI automation tools",
      "self taught developer portfolio",
      "coderafroj.me",
    ],
  },
  footerText: "Built with discipline, code & measurable growth.",
};

/** Deep-merges partial Firestore config with defaults so missing new fields never crash the UI. */
export function mergeSiteConfig(partial: Partial<SiteConfig> | null | undefined): SiteConfig {
  if (!partial) return DEFAULT_SITE_CONFIG;
  return {
    ...DEFAULT_SITE_CONFIG,
    ...partial,
    brand: { ...DEFAULT_SITE_CONFIG.brand, ...(partial.brand || {}) },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...(partial.hero || {}) },
    servicesSection: {
      ...DEFAULT_SITE_CONFIG.servicesSection,
      ...(partial.servicesSection || {}),
    },
    projectsSection: {
      ...DEFAULT_SITE_CONFIG.projectsSection,
      ...(partial.projectsSection || {}),
    },
    journeySection: {
      ...DEFAULT_SITE_CONFIG.journeySection,
      ...(partial.journeySection || {}),
    },
    contact: { ...DEFAULT_SITE_CONFIG.contact, ...(partial.contact || {}) },
    seo: { ...DEFAULT_SITE_CONFIG.seo, ...(partial.seo || {}) },
    marqueeItems:
      Array.isArray(partial.marqueeItems) && partial.marqueeItems.length > 0
        ? partial.marqueeItems
        : DEFAULT_SITE_CONFIG.marqueeItems,
    stats:
      Array.isArray(partial.stats) && partial.stats.length > 0
        ? partial.stats
        : DEFAULT_SITE_CONFIG.stats,
    services:
      Array.isArray(partial.services) && partial.services.length > 0
        ? partial.services
        : DEFAULT_SITE_CONFIG.services,
    journey:
      Array.isArray(partial.journey) && partial.journey.length > 0
        ? partial.journey
        : DEFAULT_SITE_CONFIG.journey,
  };
}

/** Subscribes to live CMS updates from Firestore. Falls back cleanly if unconfigured. */
export function subscribeToSiteConfig(
  onChange: (config: SiteConfig) => void,
  onError?: (err: Error) => void
) {
  if (!isFirebaseConfigured || !db) {
    onChange(DEFAULT_SITE_CONFIG);
    return () => {};
  }

  const ref = doc(db, CONFIG_COLLECTION, CONFIG_DOC_ID);
  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists()) {
        onChange(DEFAULT_SITE_CONFIG);
        return;
      }
      onChange(mergeSiteConfig(snapshot.data() as Partial<SiteConfig>));
    },
    (err) => {
      console.error("Failed to subscribe to siteConfig:", err);
      onError?.(err as Error);
      onChange(DEFAULT_SITE_CONFIG);
    }
  );
}

/** Saves the full SiteConfig document to Firestore (requires verified admin session). */
export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured. Add your Firebase env vars first.");
  }
  const ref = doc(db, CONFIG_COLLECTION, CONFIG_DOC_ID);
  await setDoc(ref, {
    ...config,
    updatedAt: Date.now(),
    serverUpdatedAt: serverTimestamp(),
  });
}
