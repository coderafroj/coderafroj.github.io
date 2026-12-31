"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X, Tag, ExternalLink, Layers } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { safeHref } from "@/lib/security";
import type { Project } from "@/lib/types";

interface ProjectDrawerProps {
  project: Project | null;
  contactEmail: string;
  onClose: () => void;
}

/**
 * Native-app bottom sheet on mobile, frosted side sheet on desktop.
 * Lets visitors inspect a project's live screenshot, stack, and story cleanly.
 */
export default function ProjectDrawer({ project, contactEmail, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  const mailHref = project
    ? `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(
        `Project Inquiry: ${project.title}`
      )}`
    : "#";

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[90] flex items-end md:items-stretch md:justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close project preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
          />

          {/* Drawer / Bottom Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.4 }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 w-full md:max-w-2xl max-h-[90svh] md:max-h-full md:h-full bg-[#0a0a0a] border-t md:border-t-0 md:border-l border-white/15 rounded-t-3xl md:rounded-none overflow-y-auto flex flex-col"
          >
            {/* Mobile drag handle */}
            <div className="md:hidden pt-3 pb-1 flex justify-center">
              <span className="w-10 h-1 rounded-full bg-white/25" />
            </div>

            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 md:px-8 py-4 bg-[#0a0a0a]/92 backdrop-blur-md border-b border-border">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                ↳ {project.category || "Case Study"}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 md:p-8 space-y-6 flex-1">
              {project.imageUrl ? (
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-bg">
                  <div className="flex items-center gap-1.5 px-3.5 py-2 border-b border-border bg-[#111]">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="ml-2 font-mono text-[10px] text-muted truncate">
                      {project.liveUrl || project.title}
                    </span>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={safeHref(project.imageUrl, "")}
                    alt={project.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ) : (
                <div className="h-44 rounded-2xl border border-border bg-[#111] flex items-center justify-center font-display font-extrabold text-6xl text-outline">
                  {project.title.slice(0, 2).toUpperCase()}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {project.forSale && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent text-accent-fg font-mono text-[10px] font-bold uppercase tracking-wider">
                      <Tag size={11} />
                      {project.price || "Available Build"}
                    </span>
                  )}
                  {project.featured && (
                    <span className="px-2.5 py-1 rounded-full border border-accent/50 text-accent font-mono text-[10px] uppercase tracking-wider">
                      Featured Flagship
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.04em] text-fg mb-4">
                  {project.title}
                </h3>
                <p className="text-fg-dim text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="border-t border-border pt-5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-3">
                  <Layers size={12} /> Built With
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-border text-fg-dim"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                {project.liveUrl && (
                  <a
                    href={safeHref(project.liveUrl, "#")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-accent-fg font-mono font-semibold text-xs uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={14} /> Visit Live Site
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={safeHref(project.sourceUrl, "#")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-fg font-mono text-xs uppercase tracking-[0.16em] hover:border-accent hover:text-accent transition-colors"
                  >
                    <GithubIcon size={14} /> Source
                  </a>
                )}
                <a
                  href={project.forSale ? mailHref : `/book?service=${encodeURIComponent(project.category || "Website / Web App")}`}
                  onClick={() => {
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-fg font-mono text-xs uppercase tracking-[0.16em] hover:bg-fg hover:text-bg transition-colors"
                >
                  {project.forSale ? "Buy This Build" : "Order Similar"}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
