"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Globe,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Megaphone,
  Search,
  ShoppingCart,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { useSiteData } from "@/context/SiteDataContext";
import { safeHref } from "@/lib/security";

const QUICK_LAUNCH = [
  { label: "Website / Web App", href: "/book?service=Website%20%2F%20Web%20App", icon: Globe },
  { label: "Google & Meta Ads", href: "/book?service=Google%20%26%20Meta%20Ads", icon: Megaphone },
  { label: "SEO & Google Ranking", href: "/book?service=SEO%20%26%20Google%20Ranking", icon: Search },
  { label: "E-Commerce Store", href: "/book?service=E-Commerce%20Store", icon: ShoppingCart },
];

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "github") return <GithubIcon size={17} />;
  if (platform === "linkedin") return <LinkedinIcon size={17} />;
  if (platform === "x") return <XIcon size={17} />;
  return <Globe size={17} />;
}

export default function ContactSection() {
  const { config } = useSiteData();
  const { contact } = config;

  return (
    <section id="contact" className="py-20 md:py-28 px-4 md:px-8">
      <div className="max-w-[1440px] mx-auto border-t border-border pt-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="space-y-8"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-accent block mb-3">
              ↳ {contact.index} / {contact.eyebrow}
            </span>
            <h2 className="font-display font-bold text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.94] tracking-[-0.045em] text-fg mb-5">
              {contact.title}{" "}
              <span className="bg-gradient-to-r from-[#e9ff4f] to-[#67e8f9] bg-clip-text text-transparent">
                {contact.titleAccent}
              </span>
            </h2>
            <p className="text-fg-dim text-sm md:text-base max-w-md leading-relaxed">
              Skip boring contact forms. Launch the interactive 60-second order studio — pick your
              service, goal, timeline &amp; budget in a few clean taps.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs text-fg-dim">
            <a
              href={`mailto:${encodeURIComponent(contact.email)}`}
              className="flex items-center gap-3 hover:text-accent transition-colors"
            >
              <Mail size={15} className="text-muted" />
              {contact.email}
            </a>
            <div className="flex items-center gap-3">
              <MapPin size={15} className="text-muted" />
              {contact.location}
            </div>
            <div className="flex items-center gap-3">
              <Clock size={15} className="text-muted" />
              {contact.responseTime}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {contact.socials.map((soc) => (
              <a
                key={soc.id}
                href={safeHref(soc.url, "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border text-xs font-mono uppercase tracking-wider text-fg-dim hover:border-accent hover:text-accent transition-colors"
                aria-label={soc.label}
              >
                <SocialIcon platform={soc.platform} />
                {soc.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-[30px] border border-white/14 bg-gradient-to-br from-white/[0.06] via-[#0c0c0c] to-[#080808] p-6 md:p-9 space-y-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Quick-Start Your Order
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              <ShieldCheck size={12} /> Encrypted
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {QUICK_LAUNCH.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="group p-4 rounded-2xl border border-white/12 bg-white/[0.02] hover:border-accent hover:bg-accent/10 transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className="text-accent flex-shrink-0" />
                  <span className="font-display font-semibold text-sm text-fg">{label}</span>
                </div>
                <ArrowUpRight
                  size={14}
                  className="text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </Link>
            ))}
          </div>

          <Link
            href="/book"
            className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-accent text-accent-fg font-mono font-bold text-xs uppercase tracking-[0.2em] hover:opacity-90 transition-opacity"
          >
            <Sparkles size={14} />
            Open Interactive Order Studio
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
