"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_SITE_CONFIG, subscribeToSiteConfig } from "@/lib/siteConfig";
import { subscribeToProjects } from "@/lib/projects";
import { seedProjects } from "@/lib/seedData";
import type { Project, SiteConfig } from "@/lib/types";

interface SiteDataContextValue {
  config: SiteConfig;
  projects: Project[];
  liveProjectCount: number;
  loading: boolean;
  error: string | null;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  config: DEFAULT_SITE_CONFIG,
  projects: seedProjects,
  liveProjectCount: seedProjects.length,
  loading: false,
  error: null,
});

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [projects, setProjects] = useState<Project[]>(seedProjects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let configDone = false;
    let projectsDone = false;
    const markDone = () => {
      if (configDone && projectsDone) setLoading(false);
    };

    const unsubConfig = subscribeToSiteConfig(
      (next) => {
        setConfig(next);
        configDone = true;
        markDone();
      },
      (err) => {
        setError(err.message);
        configDone = true;
        markDone();
      }
    );

    const unsubProjects = subscribeToProjects(
      (live) => {
        setProjects(live.length > 0 ? live : seedProjects);
        projectsDone = true;
        markDone();
      },
      (err) => {
        console.error("Failed to subscribe to projects:", err);
        setError(err.message);
        projectsDone = true;
        markDone();
      }
    );

    return () => {
      unsubConfig();
      unsubProjects();
    };
  }, []);

  // Sync accent CSS variable live when changed from Admin Panel.
  useEffect(() => {
    const root = document.documentElement;
    if (config.brand.accentPreset === "mono") {
      root.setAttribute("data-accent", "mono");
    } else {
      root.setAttribute("data-accent", "lime");
    }
  }, [config.brand.accentPreset]);

  return (
    <SiteDataContext.Provider
      value={{
        config,
        projects,
        liveProjectCount: projects.length,
        loading,
        error,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
