import type { Metadata } from "next";
import BookStudioClient from "@/components/BookStudioClient";

export const metadata: Metadata = {
  title: "Book a Project — Web, Ads & SEO",
  description:
    "Start your Next.js website, e-commerce store, SEO campaign, Google Ads, Meta Ads, or custom admin panel order with Codarafroj in 60 seconds. Encrypted brief submission.",
  alternates: {
    canonical: "https://coderafroj.me/book",
  },
};

export default function BookPage() {
  return <BookStudioClient />;
}
