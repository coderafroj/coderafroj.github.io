import { z } from "zod";

const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/** Rejects javascript:, data:, vbscript:, and malformed URLs to prevent XSS. */
export function safeHref(raw: string | undefined | null, fallback = "#"): string {
  if (!raw) return fallback;
  const value = raw.trim();
  if (!value) return fallback;
  if (value.startsWith("#") || value.startsWith("/")) return value;
  try {
    const parsed = new URL(value);
    return ALLOWED_PROTOCOLS.has(parsed.protocol) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function isValidOptionalUrl(raw: string): boolean {
  if (!raw.trim()) return true;
  if (raw.startsWith("#") || raw.startsWith("/")) return true;
  try {
    const parsed = new URL(raw);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

const optionalUrlSchema = z
  .string()
  .max(500)
  .refine(isValidOptionalUrl, "Only http://, https://, mailto:, or relative URLs are allowed.")
  .optional()
  .default("");

export const projectInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  description: z.string().trim().min(1, "Description is required").max(1000),
  tags: z.array(z.string().trim().min(1).max(40)).max(12),
  imageUrl: z
    .string()
    .trim()
    .max(600)
    .refine(isValidOptionalUrl, "Invalid image URL"),
  sourceUrl: optionalUrlSchema,
  liveUrl: optionalUrlSchema,
  featured: z.boolean(),
  order: z.number().int().min(0).max(9999),
  forSale: z.boolean().optional().default(false),
  price: z.string().trim().max(60).optional().default(""),
  category: z.string().trim().max(60).optional().default(""),
});

export const contactPayloadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(30).optional().default(""),
  brandName: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().max(80).optional().default("General Inquiry"),
  goal: z.string().trim().max(120).optional().default("Not specified"),
  timeline: z.string().trim().max(80).optional().default("Flexible"),
  budget: z.string().trim().max(60).optional().default("Not specified"),
  extras: z.array(z.string().trim().max(60)).max(10).optional().default([]),
  message: z.string().trim().min(5, "Please add a short note about your project.").max(3000),
  // Honeypot field: real users leave this blank; bots fill it.
  website: z.string().max(200).optional().default(""),
});

export const uploadImageSchema = z.object({
  base64: z.string().min(16, "Missing image data"),
  fileName: z.string().trim().min(1).max(160),
});

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Inspects decoded binary magic bytes to verify the file is truly a safe
 * raster image (PNG, JPEG, WebP, GIF). Blocks SVGs and disguised HTML/JS.
 */
export function detectSafeImageType(buf: Buffer): { mime: string; ext: string } | null {
  if (buf.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return { mime: "image/png", ext: "png" };
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: "image/jpeg", ext: "jpg" };
  }

  // GIF: GIF87a or GIF89a
  const header6 = buf.subarray(0, 6).toString("ascii");
  if (header6 === "GIF87a" || header6 === "GIF89a") {
    return { mime: "image/gif", ext: "gif" };
  }

  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { mime: "image/webp", ext: "webp" };
  }

  return null;
}

const serviceIconSchema = z.enum([
  "Globe",
  "Megaphone",
  "Search",
  "TrendingUp",
  "LayoutDashboard",
  "Sparkles",
  "ShoppingCart",
  "Plug",
  "Workflow",
  "BarChart3",
  "Code2",
  "ShieldCheck",
]);

export const siteConfigSchema = z.object({
  brand: z.object({
    name: z.string().trim().min(1).max(32),
    shortMark: z.string().trim().min(1).max(4),
    tagline: z.string().trim().max(180),
    flipEnabled: z.boolean(),
    flipIntervalMs: z.number().int().min(150).max(4000),
    accentPreset: z.enum(["lime", "mono"]),
    creatorsLabel: z.string().trim().max(80),
  }),
  hero: z.object({
    availabilityBadge: z.string().trim().max(80),
    headlineLine1: z.string().trim().min(1).max(80),
    headlineAccent: z.string().trim().max(80),
    headlineLine2: z.string().trim().max(80),
    bio: z.string().trim().max(600),
    buildTags: z.array(z.string().trim().min(1).max(40)).max(12),
    primaryCtaLabel: z.string().trim().min(1).max(40),
    primaryCtaHref: z.string().trim().min(1).max(300).refine(isValidOptionalUrl),
    secondaryCtaLabel: z.string().trim().min(1).max(40),
    secondaryCtaHref: z.string().trim().min(1).max(300).refine(isValidOptionalUrl),
    terminalTitle: z.string().trim().max(60),
    terminalLines: z
      .array(
        z.object({
          prompt: z.string().max(8),
          text: z.string().max(120),
          highlight: z.boolean().optional(),
        })
      )
      .max(12),
    miniStats: z
      .array(z.object({ value: z.string().max(16), label: z.string().max(40) }))
      .max(6),
  }),
  marqueeItems: z.array(z.string().trim().min(1).max(40)).max(24),
  stats: z
    .array(
      z.object({
        id: z.string().min(1).max(40),
        value: z.number().min(0).max(999999),
        suffix: z.string().max(10),
        label: z.string().trim().min(1).max(60),
        useLiveProjectCount: z.boolean().optional(),
      })
    )
    .max(8),
  servicesSection: z.object({
    index: z.string().max(6),
    eyebrow: z.string().max(60),
    title: z.string().max(80),
    titleAccent: z.string().max(80),
    subtitle: z.string().max(260),
  }),
  services: z
    .array(
      z.object({
        id: z.string().min(1).max(40),
        index: z.string().max(6),
        icon: serviceIconSchema,
        category: z.string().trim().max(40),
        title: z.string().trim().min(1).max(80),
        description: z.string().trim().max(320),
        ctaLabel: z.string().trim().max(40),
        ctaHref: z.string().trim().max(300).refine(isValidOptionalUrl),
        tags: z.array(z.string().trim().max(32)).max(6),
        featured: z.boolean().optional(),
      })
    )
    .max(12),
  projectsSection: z.object({
    index: z.string().max(6),
    eyebrow: z.string().max(60),
    title: z.string().max(80),
    titleAccent: z.string().max(80),
    subtitle: z.string().max(260),
  }),
  journeySection: z.object({
    index: z.string().max(6),
    eyebrow: z.string().max(60),
    title: z.string().max(80),
    titleAccent: z.string().max(80),
    intro: z.string().max(400),
  }),
  journey: z
    .array(
      z.object({
        id: z.string().min(1).max(40),
        role: z.string().trim().max(60),
        title: z.string().trim().min(1).max(100),
        text: z.string().trim().max(500),
      })
    )
    .max(12),
  contact: z.object({
    index: z.string().max(6),
    eyebrow: z.string().max(60),
    title: z.string().max(80),
    titleAccent: z.string().max(80),
    subtitle: z.string().max(260),
    email: z.string().trim().email().max(160),
    location: z.string().trim().max(80),
    responseTime: z.string().trim().max(80),
    socials: z
      .array(
        z.object({
          id: z.string().min(1).max(40),
          platform: z.enum(["github", "linkedin", "x", "instagram", "website"]),
          label: z.string().trim().max(40),
          url: z.string().trim().min(1).max(300).refine(isValidOptionalUrl),
        })
      )
      .max(8),
  }),
  seo: z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().min(1).max(260),
    keywords: z.array(z.string().trim().min(1).max(50)).max(30),
  }),
  footerText: z.string().trim().max(160),
  updatedAt: z.number().optional(),
});
