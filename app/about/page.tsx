import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Afroj Ahmad",
  description:
    "Meet Afroj Ahmad (Codarafroj) — 100% self-taught full-stack developer from Bareilly behind bytecores.in, play.coderafroj.me, custom admin CMS platforms, SEO, and Google/Meta Ads.",
  alternates: {
    canonical: "https://coderafroj.me/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
