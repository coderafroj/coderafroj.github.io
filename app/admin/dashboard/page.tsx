"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  ExternalLink,
  FolderKanban,
  Type,
  Layers,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  DEFAULT_SITE_CONFIG,
  saveSiteConfig,
  subscribeToSiteConfig,
} from "@/lib/siteConfig";
import { siteConfigSchema } from "@/lib/security";
import type { SiteConfig } from "@/lib/types";
import ProjectsManager from "@/components/admin/ProjectsManager";
import SiteContentManager from "@/components/admin/SiteContentManager";
import ServicesStatsManager from "@/components/admin/ServicesStatsManager";
import JourneySeoManager from "@/components/admin/JourneySeoManager";
import InquiriesInbox from "@/components/admin/InquiriesInbox";

type TabId = "projects" | "content" | "services" | "seo" | "inbox";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "content", label: "Brand & Hero", icon: Type },
  { id: "services", label: "Services & Stats", icon: Layers },
  { id: "seo", label: "Journey & SEO", icon: Globe },
  { id: "inbox", label: "Encrypted Inbox", icon: ShieldCheck },
];

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("projects");
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [configLoaded, setConfigLoaded] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!loading && !user) router.replace("/admin");
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeToSiteConfig(
      (live) => {
        setConfig(live);
        setConfigLoaded(true);
      },
      (err) => {
        setStatusMessage({ type: "error", text: err.message });
        setConfigLoaded(true);
      }
    );
    return unsub;
  }, [user]);

  async function handleSaveConfig(next: SiteConfig) {
    setStatusMessage(null);
    const parsed = siteConfigSchema.safeParse(next);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      setStatusMessage({
        type: "error",
        text: `${issue?.path.join(".") || "Field"}: ${issue?.message || "Invalid value"}`,
      });
      return;
    }

    setSavingConfig(true);
    try {
      await saveSiteConfig(parsed.data);
      setConfig(parsed.data);
      setStatusMessage({
        type: "ok",
        text: "Saved live — your public site updated instantly.",
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Could not save site config.",
      });
    } finally {
      setSavingConfig(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-widest text-muted">
        Verifying admin session…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 bg-bg/95 backdrop-blur border-b border-border px-5 md:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-lg text-fg flex items-center gap-2">
              <span className="w-2 h-2 bg-accent" />
              CODARAFROJ
              <span className="text-muted font-normal">/ Control Panel</span>
            </p>
            <p className="font-mono text-[11px] text-muted">{user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 border border-border text-[11px] font-mono uppercase tracking-wider hover:border-accent transition-colors"
            >
              <ExternalLink size={13} /> View Site
            </a>
            <button
              type="button"
              onClick={() => logout()}
              className="flex items-center gap-2 px-3 py-2 border border-border text-[11px] font-mono uppercase tracking-wider invert-hover transition-colors"
            >
              <LogOut size={13} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 md:px-8 py-8">
        {/* Tabs */}
        <nav
          aria-label="Dashboard sections"
          className="flex overflow-x-auto gap-1 border-b border-border mb-8 pb-px"
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setStatusMessage(null);
                }}
                className={`flex items-center gap-2 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? "border-accent text-accent"
                    : "border-transparent text-muted hover:text-fg"
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            );
          })}
        </nav>

        {statusMessage && (
          <div
            className={`mb-6 px-4 py-3 border font-mono text-xs ${
              statusMessage.type === "ok"
                ? "border-accent/50 text-accent bg-surface"
                : "border-border-strong text-fg bg-surface"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {tab === "projects" && <ProjectsManager />}

        {tab === "content" && configLoaded && (
          <SiteContentManager
            key={config.updatedAt || "init-content"}
            config={config}
            saving={savingConfig}
            onSave={handleSaveConfig}
          />
        )}

        {tab === "services" && configLoaded && (
          <ServicesStatsManager
            key={config.updatedAt || "init-services"}
            config={config}
            saving={savingConfig}
            onSave={handleSaveConfig}
          />
        )}

        {tab === "seo" && configLoaded && (
          <JourneySeoManager
            key={config.updatedAt || "init-seo"}
            config={config}
            saving={savingConfig}
            onSave={handleSaveConfig}
          />
        )}

        {tab === "inbox" && <InquiriesInbox />}

        {!configLoaded && tab !== "projects" && tab !== "inbox" && (
          <p className="font-mono text-xs text-muted py-6">Loading site config…</p>
        )}
      </div>
    </div>
  );
}
