"use client";

import { motion } from "framer-motion";
import { useSiteData } from "@/context/SiteDataContext";

export default function JourneySection() {
  const { config } = useSiteData();
  const { journeySection, journey } = config;

  return (
    <section id="journey" className="py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="border-t border-border pt-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-muted block mb-3">
              {journeySection.index} / {journeySection.eyebrow}
            </span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em] text-fg">
              {journeySection.title}{" "}
              <span className="italic font-light text-fg-dim">{journeySection.titleAccent}</span>
            </h2>
          </div>
          <p className="text-fg-dim text-sm md:text-base max-w-md leading-relaxed border-l border-accent pl-4">
            {journeySection.intro}
          </p>
        </div>

        <div className="grid md:grid-cols-3 border-t border-l border-border">
          {journey.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.08, 0.24) }}
              className="p-6 md:p-8 border-r border-b border-border bg-bg flex flex-col justify-between min-h-[240px]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                {String(i + 1).padStart(2, "0")} / {item.role}
              </span>
              <div className="mt-10">
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-[-0.025em] text-fg mb-3">
                  {item.title}
                </h3>
                <p className="text-fg-dim text-sm leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
