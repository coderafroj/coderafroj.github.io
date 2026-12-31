"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Tag } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { safeHref } from "@/lib/security";
import type { Project } from "@/lib/types";

export default function ProjectCard({
  project,
  index,
  contactEmail,
}: {
  project: Project;
  index: number;
  contactEmail: string;
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(project.imageUrl) && !imgError;

  const primaryHref = project.forSale
    ? `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(
        `Inquiry: ${project.title}`
      )}`
    : safeHref(project.liveUrl || project.sourceUrl, "#contact");

  const isExternal = !project.forSale && primaryHref.startsWith("http");

  return (
    <motion.a
      href={primaryHref}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.07, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className={`group relative block overflow-hidden card-frame ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      {project.forSale && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-accent text-accent-fg text-[11px] font-mono font-semibold px-3 py-1.5 uppercase tracking-wider">
          <Tag size={11} />
          {project.price || "Available"}
        </div>
      )}

      <div className="grid md:grid-cols-2 h-full">
        <div className="p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {project.category && <span>/ {project.category}</span>}
              {project.featured && (
                <span className="border border-accent/50 px-2 py-0.5 text-accent">Featured</span>
              )}
            </div>
            <h3 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.03em] text-fg mb-3 group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-fg-dim text-sm leading-relaxed mb-6">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-7">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] uppercase tracking-wider text-fg-dim border border-border px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-fg group-hover:text-accent transition-colors">
            {project.forSale ? (
              <>Get This Build</>
            ) : (
              <>
                {project.liveUrl ? null : project.sourceUrl ? <GithubIcon size={14} /> : null}
                {project.liveUrl ? "View Live" : "View Source"}
              </>
            )}
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200"
            />
          </div>
        </div>

        <div className="relative min-h-[220px] md:min-h-[280px] overflow-hidden bg-[#0a0a0a] border-t md:border-t-0 md:border-l border-border">
          {showImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={safeHref(project.imageUrl, "")}
                alt={project.title}
                loading="lazy"
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-cover grayscale-[45%] group-hover:grayscale-0 opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent md:bg-gradient-to-l" />
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8 select-none">
              <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                <span>BUILD</span>
                <span>#{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="font-display font-extrabold text-[clamp(3.2rem,6vw,5.5rem)] leading-none tracking-[-0.06em] text-outline group-hover:text-accent/20 transition-colors">
                {project.title.slice(0, 2).toUpperCase()}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">
                {project.category || "PRODUCTION BUILD"}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.a>
  );
}
