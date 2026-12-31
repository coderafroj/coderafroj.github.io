"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Megaphone,
  Search,
  TrendingUp,
  LayoutDashboard,
  Sparkles,
  ShoppingCart,
  Plug,
  Workflow,
  BarChart3,
  Code2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { safeHref } from "@/lib/security";
import type { ServiceIconName } from "@/lib/types";

const ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  Globe,
  Megaphone,
  Search,
  TrendingUp,
  LayoutDashboard,
  Sparkles,
  ShoppingCart,
  Plug,
  Workflow,
  BarChart3,
  Code2,
  ShieldCheck,
};

/**
 * anoma.ly-inspired hairline 3-column editorial directory grid.
 * Each cell inverts crisply to the active studio accent on hover/focus.
 */
export default function CapabilitiesSection() {
  const { config } = useSiteData();
  const { servicesSection, services } = config;

  return (
    <section id="capabilities" className="pt-20 md:pt-28 pb-12 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="border-t border-border pt-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-muted block mb-3">
              {servicesSection.index} / {servicesSection.eyebrow}
            </span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em] text-fg">
              {servicesSection.title}{" "}
              <span className="italic font-light text-fg-dim">{servicesSection.titleAccent}</span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim max-w-sm leading-relaxed">
            {servicesSection.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 border-t border-l border-border">
          {services.map((srv, i) => {
            const Icon = ICON_MAP[srv.icon] || Globe;
            return (
              <motion.a
                key={srv.id}
                href={safeHref(srv.ctaHref, "#contact")}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.25) }}
                className="group accent-hover relative flex flex-col justify-between min-h-[300px] md:min-h-[350px] p-6 md:p-7 border-r border-b border-border bg-bg"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted group-hover:text-accent-fg/75 transition-colors">
                    {srv.index} / {srv.category}
                  </span>
                  <Icon
                    size={20}
                    strokeWidth={1.6}
                    className="text-fg-dim group-hover:text-accent-fg transition-colors"
                  />
                </div>

                <div className="mt-auto pt-12">
                  <h3 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.03em] text-fg group-hover:text-accent-fg mb-3 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-fg-dim text-sm leading-relaxed mb-5 group-hover:text-accent-fg/80 transition-colors">
                    {srv.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {srv.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-border text-muted group-hover:border-accent-fg/30 group-hover:text-accent-fg transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg group-hover:text-accent-fg transition-colors">
                    {srv.ctaLabel}
                    <ArrowUpRight
                      size={14}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
