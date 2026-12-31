"use client";

import { useSiteData } from "@/context/SiteDataContext";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  const { config, projects, loading, error } = useSiteData();
  const { projectsSection } = config;

  return (
    <section id="work" className="py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="border-t border-border pt-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-muted block mb-3">
              {projectsSection.index} / {projectsSection.eyebrow}
            </span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em] text-fg">
              {projectsSection.title}{" "}
              <span className="italic font-light text-fg-dim">{projectsSection.titleAccent}</span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim max-w-sm leading-relaxed">
            {projectsSection.subtitle}
          </p>
        </div>

        {error && (
          <p className="mb-6 border border-border px-4 py-2.5 font-mono text-xs text-fg-dim">
            Showing cached builds while live database reconnects.
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              contactEmail={config.contact.email}
            />
          ))}
        </div>

        {loading && (
          <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted">
            Syncing live builds…
          </p>
        )}
      </div>
    </section>
  );
}
