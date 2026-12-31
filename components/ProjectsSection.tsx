"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Eye, Tag, Globe, Zap } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";
import { safeHref } from "@/lib/security";
import ProjectDrawer from "./ProjectDrawer";
import type { Project } from "@/lib/types";

type FilterKey = "all" | "live" | "sale";

/**
 * Full-width bespoke art-directed showcase stage inspired by edesigninteractive.com
 * and filaexplore.com/woods — every flagship project lives inside its own color world
 * with a tilted browser frame & subtle scroll parallax.
 */
function FlagshipStage({
  project,
  index,
  theme,
  onInspect,
}: {
  project: Project;
  index: number;
  theme: "cobalt" | "emerald";
  onInspect: (p: Project) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], index % 2 === 0 ? [-1.8, 1.2] : [1.8, -1.2]);

  const isCobalt = theme === "cobalt";

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-[28px] md:rounded-[36px] border ${
        isCobalt
          ? "bg-[#eef3ff] text-[#0c1527] border-[#d3defc]"
          : "bg-[#0a1210] text-[#f3f6f4] border-emerald-400/25"
      }`}
    >
      {/* Subtle decorative radial atmosphere */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[110px] opacity-35 ${
          isCobalt ? "bg-[#2563eb]" : "bg-[#10b981]"
        }`}
      />

      <div className="relative z-10 p-6 sm:p-8 md:p-12 lg:p-14 grid lg:grid-cols-[0.95fr_1.05fr] gap-8 lg:gap-12 items-center">
        {/* Left copy + tilted stamp pill */}
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`font-mono text-[10px] font-bold uppercase tracking-[0.22em] px-3 py-1 rounded-full ${
                isCobalt ? "bg-[#0c1527] text-white" : "bg-[#e9ff4f] text-[#050505]"
              }`}
            >
              {String(index + 1).padStart(2, "0")} · {project.category || "Flagship"}
            </span>
            <span
              className={`inline-block font-serif italic text-sm px-3.5 py-0.5 rounded-full -rotate-2 ${
                isCobalt
                  ? "bg-[#2563eb] text-white"
                  : "bg-emerald-400/15 text-emerald-300 border border-emerald-400/35"
              }`}
            >
              Live in production
            </span>
          </div>

          <div>
            <h3 className="font-display font-extrabold text-[clamp(2rem,4.6vw,4rem)] leading-[0.94] tracking-[-0.045em] mb-4">
              {project.title}
            </h3>
            <p
              className={`text-sm md:text-base leading-relaxed max-w-lg ${
                isCobalt ? "text-[#32415c]" : "text-white/75"
              }`}
            >
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                  isCobalt
                    ? "border-[#0c1527]/15 text-[#1e2d4a] bg-white/70"
                    : "border-white/15 text-white/80 bg-white/5"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={safeHref(project.liveUrl, "#")}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono font-semibold text-xs uppercase tracking-[0.16em] transition-transform hover:scale-[1.03] ${
                  isCobalt
                    ? "bg-[#1d4ed8] text-white"
                    : "bg-[#34d399] text-[#050505]"
                }`}
              >
                <Globe size={14} />
                Visit Live
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            )}
            <button
              type="button"
              onClick={() => onInspect(project)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono text-xs uppercase tracking-[0.16em] border cursor-pointer transition-colors ${
                isCobalt
                  ? "border-[#0c1527]/25 text-[#0c1527] hover:bg-[#0c1527] hover:text-white"
                  : "border-white/25 text-white hover:bg-white hover:text-[#050505]"
              }`}
            >
              <Eye size={14} />
              Case Study
            </button>
          </div>
        </div>

        {/* Right: Parallax tilted browser mockup with real screenshot */}
        <motion.button
          type="button"
          onClick={() => onInspect(project)}
          style={{ y: imageY, rotate: rotateZ }}
          className="group relative block w-full text-left cursor-pointer focus-visible:outline-none"
          aria-label={`Inspect ${project.title} screenshot`}
        >
          <div
            className={`overflow-hidden rounded-2xl border shadow-[0_32px_70px_rgba(0,0,0,0.28)] ${
              isCobalt ? "border-[#0c1527]/12 bg-white" : "border-white/15 bg-[#050505]"
            }`}
          >
            <div
              className={`flex items-center justify-between px-4 py-2.5 border-b ${
                isCobalt ? "border-[#e5eaf5] bg-[#f8faff]" : "border-white/10 bg-[#111513]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span
                className={`font-mono text-[10px] truncate max-w-[65%] ${
                  isCobalt ? "text-[#5a6b8a]" : "text-white/55"
                }`}
              >
                {project.liveUrl?.replace("https://", "") || project.title}
              </span>
              <ArrowUpRight
                size={13}
                className={isCobalt ? "text-[#1d4ed8]" : "text-emerald-400"}
              />
            </div>

            {project.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={safeHref(project.imageUrl, "")}
                alt={`${project.title} live website screenshot`}
                className="w-full h-auto aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            ) : (
              <div className="aspect-[16/10] flex items-center justify-center font-display font-extrabold text-6xl opacity-25">
                {project.title.slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>

          {/* Floating quick badge */}
          <div
            className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider shadow-lg absolute -bottom-4 left-6 ${
              isCobalt ? "bg-[#0c1527] text-white" : "bg-[#e9ff4f] text-[#050505]"
            }`}
          >
            <Zap size={12} />
            Click to inspect build
          </div>
        </motion.button>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const { config, projects, loading, error } = useSiteData();
  const { projectsSection } = config;
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = projects.filter((p) => {
    if (filter === "live") return Boolean(p.liveUrl);
    if (filter === "sale") return Boolean(p.forSale);
    return true;
  });

  const flagships = filtered.filter((p) => p.imageUrl && p.featured).slice(0, 2);
  const flagshipIds = new Set(flagships.map((f) => f.id));
  const others = filtered.filter((p) => !flagshipIds.has(p.id));

  return (
    <section id="work" className="py-20 md:py-28 px-4 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-border pt-6 mb-10">
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-accent block mb-3">
              ↳ {projectsSection.index} / {projectsSection.eyebrow}
            </span>
            <h2 className="font-display font-bold text-[clamp(2.3rem,5.4vw,4.8rem)] leading-[0.93] tracking-[-0.045em] text-fg">
              {projectsSection.title}{" "}
              <span className="italic font-light text-fg-dim">{projectsSection.titleAccent}</span>
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: `All (${projects.length})` },
                { id: "live", label: "Live Sites" },
                { id: "sale", label: "For Sale" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  filter === btn.id
                    ? "bg-accent text-accent-fg font-semibold"
                    : "border border-border text-fg-dim hover:border-white/35"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p className="mb-6 rounded-xl border border-border px-4 py-2.5 font-mono text-xs text-fg-dim">
            Showing cached builds while live database reconnects.
          </p>
        )}

        {/* Bespoke full-width color-world flagship stages */}
        {flagships.length > 0 && (
          <div className="space-y-8 md:space-y-10 mb-10 md:mb-12">
            {flagships.map((proj, idx) => (
              <FlagshipStage
                key={proj.id}
                project={proj}
                index={idx}
                theme={idx % 2 === 0 ? "cobalt" : "emerald"}
                onInspect={setSelected}
              />
            ))}
          </div>
        )}

        {/* Remaining builds / products in tactile interactive rail */}
        {others.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {others.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setSelected(project)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.2) }}
                className="group text-left rounded-[24px] border border-border bg-[#0c0c0c] hover:border-accent/60 p-6 md:p-8 flex flex-col justify-between min-h-[260px] transition-all hover:-translate-y-1 cursor-pointer"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {String(flagships.length + idx + 1).padStart(2, "0")} /{" "}
                      {project.category || "Build"}
                    </span>
                    {project.forSale && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent text-accent-fg font-mono text-[10px] font-bold uppercase">
                        <Tag size={10} />
                        {project.price || "For Sale"}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.03em] text-fg group-hover:text-accent transition-colors mb-3">
                    {project.title}
                  </h3>
                  <p className="text-fg-dim text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider text-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fg group-hover:text-accent transition-colors">
                    Inspect <ArrowUpRight size={13} />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <p className="font-mono text-xs text-muted py-12 text-center border border-border rounded-2xl">
            No projects match this filter yet.
          </p>
        )}

        {loading && (
          <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted">
            Syncing live database…
          </p>
        )}
      </div>

      <ProjectDrawer
        project={selected}
        contactEmail={config.contact.email}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
