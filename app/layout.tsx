import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Inter,
  JetBrains_Mono,
  Syne,
  Permanent_Marker,
  Playfair_Display,
  Silkscreen,
  UnifrakturMaguntia,
} from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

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

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const permanentMarker = Permanent_Marker({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: ["400"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["700", "800"],
});

const silkscreen = Silkscreen({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const gothic = UnifrakturMaguntia({
  variable: "--font-gothic",
  subsets: ["latin"],
  weight: ["400"],
});

const SITE_URL = "https://coderafroj.me";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Codarafroj — Web Development, SEO, Google & Meta Ads",
    template: "%s | Codarafroj",
  },
  description:
    "Codarafroj (Afroj Ahmad) builds high-speed Next.js websites, custom admin panels, AI automation tools, and runs ROI-focused SEO, Google Ads, Meta Ads, and digital marketing.",
  keywords: [
    "Codarafroj",
    "codarafroj",
    "Afroj Ahmad",
    "Next.js developer India",
    "full stack web developer",
    "website development and SEO",
    "digital marketing expert India",
    "SEO specialist",
    "Google Ads management",
    "Meta Ads expert",
    "Facebook Instagram ads",
    "custom admin panel developer",
    "e-commerce website developer",
    "AI automation tools",
    "self taught developer portfolio",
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
      "Websites that rank, ads that convert, systems that scale. Full-stack Next.js engineering + digital growth by Afroj Ahmad.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Codarafroj — Web Development, SEO, Google & Meta Ads",
    description:
      "Websites that rank, ads that convert, systems that scale. Full-stack Next.js engineering + digital growth.",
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
      jobTitle: "Full-Stack Developer & Digital Growth Specialist",
      description:
        "100% self-taught developer building Next.js web apps, custom admin panels, AI tools, and running SEO, Google Ads, and Meta Ads campaigns.",
      sameAs: [
        "https://github.com/coderafroj",
        "https://www.linkedin.com/in/afroj-ahmad-6a626729a",
        "https://x.com/codarafroj",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "Technical SEO",
        "Google Ads",
        "Meta Ads",
        "Digital Marketing",
        "Conversion Rate Optimization",
        "AI Automation",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Codarafroj Digital Studio",
      url: SITE_URL,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: "Worldwide",
      serviceType: [
        "Web Application Development",
        "Search Engine Optimization (SEO)",
        "Google Ads Management",
        "Meta Ads Management",
        "Digital Marketing",
        "Custom Admin Panel Development",
        "AI Automation",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering & Growth Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Next.js Websites & Web Applications" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Technical SEO & Search Ranking" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Google & Meta Paid Advertising" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Custom CMS & Admin Panels" },
          },
        ],
      },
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
    syne.variable,
    permanentMarker.variable,
    playfair.variable,
    silkscreen.variable,
    gothic.variable,
  ].join(" ");

  return (
    <html lang="en" data-accent="lime">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${fontClasses} antialiased bg-bg text-fg overflow-x-clip`}>
        <div className="grain-bg" aria-hidden />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
