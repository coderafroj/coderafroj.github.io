import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Inter,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import LenisProvider from "@/components/LenisProvider";
import PerimeterFrame from "@/components/PerimeterFrame";
import MobileAppBar from "@/components/MobileAppBar";
import VisitorPing from "@/components/VisitorPing";

// Lean 4-font stack for crisp editorial hierarchy + fast initial page load.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["600"],
});

const SITE_URL = "https://coderafroj.me";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Codarafroj — Next.js Web Developer, SEO Expert, Google & Meta Ads",
    template: "%s | Codarafroj",
  },
  description:
    "Hire Codarafroj (Afroj Ahmad) for custom Next.js websites, e-commerce stores, admin panels, technical SEO, Google Ads & Meta Ads lead generation in Bareilly, India & worldwide.",
  keywords: [
    "Codarafroj",
    "codarafroj",
    "Afroj Ahmad",
    "Next.js developer India",
    "hire Next.js developer",
    "full stack web developer India",
    "website developer in Bareilly",
    "web designer Bareilly UP",
    "SEO expert India",
    "SEO expert in Bareilly UP",
    "technical SEO optimization services",
    "local SEO expert Bareilly",
    "Google Ads specialist India",
    "Google Ads management Bareilly",
    "Meta Ads agency for lead generation",
    "Facebook Instagram ads expert",
    "performance marketing freelancer India",
    "digital marketing freelancer Bareilly",
    "web development and digital marketing",
    "custom admin panel developer",
    "e-commerce website developer India",
    "high converting landing page designer",
    "AI automation tools developer",
    "ByteCore Computer Centre developer",
    "Codarafroj Play O Level quiz",
    "coderafroj.me",
  ],
  authors: [{ name: "Codarafroj", url: SITE_URL }],
  creator: "Codarafroj",
  publisher: "Codarafroj",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Codarafroj",
    title: "Codarafroj — Web Development, SEO, Google & Meta Ads",
    description:
      "Websites & apps built to stand out. Technical SEO, Google Ads & Meta Ads engineered for real leads by Afroj Ahmad.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Codarafroj — Web Development, SEO, Google & Meta Ads",
    description:
      "Custom Next.js websites, encrypted admin panels, technical SEO, Google Ads & Meta Ads.",
    creator: "@codarafroj",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Afroj Ahmad",
      alternateName: "Codarafroj",
      url: SITE_URL,
      jobTitle: "Full-Stack Web Developer, SEO & Paid Ads Specialist",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bareilly",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/coderafroj",
        "https://www.linkedin.com/in/afroj-ahmad-6a626729a",
        "https://x.com/codarafroj",
        "https://bytecores.in",
        "https://play.coderafroj.me",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "Technical SEO",
        "Local SEO",
        "Google Ads",
        "Meta Ads",
        "Performance Marketing",
        "Conversion Rate Optimization",
        "Custom Admin Panels",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Codarafroj Digital Studio",
      url: SITE_URL,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: ["Bareilly", "Uttar Pradesh", "India", "Worldwide"],
      serviceType: [
        "Next.js Web Development",
        "Full-Stack Web Applications",
        "E-Commerce Store Development",
        "Technical SEO & Local Search Ranking",
        "Google Ads & PPC Management",
        "Meta Ads (Facebook & Instagram)",
        "Custom Admin CMS Panels",
        "AI Automation",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    bricolage.variable,
    inter.variable,
    jetbrainsMono.variable,
    playfair.variable,
  ].join(" ");

  return (
    <html lang="en" data-accent="mono">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${fontClasses} antialiased bg-bg text-fg overflow-x-clip`}>
        <div className="grain-bg" aria-hidden />
        <CustomCursor />
        <PerimeterFrame />
        <LenisProvider>{children}</LenisProvider>
        <MobileAppBar />
        <VisitorPing />
      </body>
    </html>
  );
}
