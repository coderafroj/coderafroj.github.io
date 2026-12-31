export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  sourceUrl?: string;
  liveUrl?: string;
  featured: boolean;
  order: number;
  createdAt: number;
  /** If true, this is shown as an available build/product rather than pure portfolio work. */
  forSale?: boolean;
  /** Display price, e.g. "₹4,999" or "Starts at ₹9,999". Only shown when forSale is true. */
  price?: string;
  category?: string;
}

export type ProjectInput = Omit<Project, "id" | "createdAt">;

export type ServiceIconName =
  | "Globe"
  | "Megaphone"
  | "Search"
  | "TrendingUp"
  | "LayoutDashboard"
  | "Sparkles"
  | "ShoppingCart"
  | "Plug"
  | "Workflow"
  | "BarChart3"
  | "Code2"
  | "ShieldCheck";

export interface ServiceItem {
  id: string;
  index: string;
  icon: ServiceIconName;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  tags: string[];
  featured?: boolean;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  /** If true, dynamically uses live shipped project count. */
  useLiveProjectCount?: boolean;
}

export interface JourneyItem {
  id: string;
  role: string;
  title: string;
  text: string;
}

export interface TerminalLine {
  prompt: string;
  text: string;
  highlight?: boolean;
}

export interface SocialLink {
  id: string;
  platform: "github" | "linkedin" | "x" | "instagram" | "website";
  label: string;
  url: string;
}

export type AccentPreset = "lime" | "mono";

export interface SiteConfig {
  brand: {
    name: string;
    shortMark: string;
    tagline: string;
    flipEnabled: boolean;
    flipIntervalMs: number;
    accentPreset: AccentPreset;
    creatorsLabel: string;
  };
  hero: {
    availabilityBadge: string;
    headlineLine1: string;
    headlineAccent: string;
    headlineLine2: string;
    bio: string;
    buildTags: string[];
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    terminalTitle: string;
    terminalLines: TerminalLine[];
    miniStats: { value: string; label: string }[];
  };
  marqueeItems: string[];
  stats: StatItem[];
  servicesSection: {
    index: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  services: ServiceItem[];
  projectsSection: {
    index: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  journeySection: {
    index: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
  };
  journey: JourneyItem[];
  contact: {
    index: string;
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    email: string;
    location: string;
    responseTime: string;
    socials: SocialLink[];
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  footerText: string;
  updatedAt?: number;
}

export type OrderStatus = "new" | "review" | "active" | "completed";

export interface InquiryItem {
  id: string;
  orderCode: string;
  name: string;
  email: string;
  phone: string;
  brandName: string;
  service: string;
  goal: string;
  timeline: string;
  budget: string;
  extras: string[];
  message: string;
  status: OrderStatus;
  encrypted: boolean;
  read: boolean;
  createdAt: number;
}
