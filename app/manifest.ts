import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Codarafroj Studio — Web, Ads & SEO",
    short_name: "Codarafroj",
    description:
      "Full-stack Next.js websites, interactive apps, Google & Meta Ads, and technical SEO by Afroj Ahmad (Codarafroj).",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    orientation: "portrait",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
