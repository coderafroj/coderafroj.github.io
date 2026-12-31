"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { ServiceIconName, ServiceItem, SiteConfig, StatItem } from "@/lib/types";

const ICONS: ServiceIconName[] = [
  "Globe",
  "Megaphone",
  "Search",
  "TrendingUp",
  "LayoutDashboard",
  "Sparkles",
  "ShoppingCart",
  "Plug",
  "Workflow",
  "BarChart3",
  "Code2",
  "ShieldCheck",
];

interface Props {
  config: SiteConfig;
  saving: boolean;
  onSave: (next: SiteConfig) => Promise<void>;
}

export default function ServicesStatsManager({ config, saving, onSave }: Props) {
  const [services, setServices] = useState<ServiceItem[]>(config.services);
  const [stats, setStats] = useState<StatItem[]>(config.stats);
  const [servicesSection, setServicesSection] = useState(config.servicesSection);

  function addService() {
    const idx = String(services.length + 1).padStart(2, "0");
    setServices((prev) => [
      ...prev,
      {
        id: `srv-${Date.now()}`,
        index: idx,
        icon: "Globe",
        category: "Growth",
        title: "New Service",
        description: "Describe what you deliver and the measurable outcome.",
        ctaLabel: "Get Started",
        ctaHref: "#contact",
        tags: ["Custom"],
      },
    ]);
  }

  function updateService(id: string, patch: Partial<ServiceItem>) {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function removeService(id: string) {
    setServices((prev) => prev.filter((s) => s.id !== id));
  }

  function addStat() {
    setStats((prev) => [
      ...prev,
      { id: `st-${Date.now()}`, value: 10, suffix: "+", label: "New Metric" },
    ]);
  }

  function updateStat(id: string, patch: Partial<StatItem>) {
    setStats((prev) => prev.map((st) => (st.id === id ? { ...st, ...patch } : st)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave({
      ...config,
      servicesSection,
      services,
      stats,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-fg">Services & Stats</h2>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mt-1">
            Edit your Web Dev, Google/Meta Ads, SEO, and Marketing cards + live stats strip.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2 bg-accent text-accent-fg font-mono font-semibold text-xs uppercase tracking-wider hover:opacity-90 disabled:opacity-60"
        >
          <Save size={13} /> {saving ? "Saving…" : "Save Live"}
        </button>
      </div>

      {/* Section Header */}
      <div className="card-frame p-6 space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
          Section Header
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            value={servicesSection.title}
            onChange={(e) => setServicesSection((s) => ({ ...s, title: e.target.value }))}
            placeholder="Title"
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
          <input
            value={servicesSection.titleAccent}
            onChange={(e) =>
              setServicesSection((s) => ({ ...s, titleAccent: e.target.value }))
            }
            placeholder="Accent title"
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>
        <textarea
          rows={2}
          value={servicesSection.subtitle}
          onChange={(e) => setServicesSection((s) => ({ ...s, subtitle: e.target.value }))}
          className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none resize-none"
        />
      </div>

      {/* Services list */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            Services ({services.length})
          </h3>
          <button
            type="button"
            onClick={addService}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-border font-mono text-xs uppercase hover:border-accent transition-colors"
          >
            <Plus size={13} /> Add Service
          </button>
        </div>

        <div className="grid gap-4">
          {services.map((srv) => (
            <div key={srv.id} className="card-frame p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <input
                    value={srv.index}
                    onChange={(e) => updateService(srv.id, { index: e.target.value })}
                    className="w-12 bg-bg border border-border px-2 py-1 font-mono text-xs focus:border-accent outline-none"
                  />
                  <input
                    value={srv.category}
                    onChange={(e) => updateService(srv.id, { category: e.target.value })}
                    placeholder="Category"
                    className="w-36 bg-bg border border-border px-2 py-1 font-mono text-xs focus:border-accent outline-none"
                  />
                  <select
                    value={srv.icon}
                    onChange={(e) =>
                      updateService(srv.id, { icon: e.target.value as ServiceIconName })
                    }
                    className="bg-bg border border-border px-2 py-1 font-mono text-xs focus:border-accent outline-none"
                  >
                    {ICONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => removeService(srv.id)}
                  className="p-1.5 border border-border hover:border-fg invert-hover transition-colors"
                  aria-label="Remove service"
                >
                  <Trash2 size={13} />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  value={srv.title}
                  onChange={(e) => updateService(srv.id, { title: e.target.value })}
                  placeholder="Service title"
                  className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
                />
                <input
                  value={srv.ctaLabel}
                  onChange={(e) => updateService(srv.id, { ctaLabel: e.target.value })}
                  placeholder="CTA Label"
                  className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
                />
              </div>

              <textarea
                rows={2}
                value={srv.description}
                onChange={(e) => updateService(srv.id, { description: e.target.value })}
                className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none resize-none"
              />

              <input
                value={srv.tags.join(", ")}
                onChange={(e) =>
                  updateService(srv.id, {
                    tags: e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="Tags (comma separated)"
                className="w-full bg-bg border border-border px-3 py-2 font-mono text-xs focus:border-accent outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            Stats Strip ({stats.length})
          </h3>
          <button
            type="button"
            onClick={addStat}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-border font-mono text-xs uppercase hover:border-accent transition-colors"
          >
            <Plus size={13} /> Add Stat
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {stats.map((st) => (
            <div key={st.id} className="card-frame p-4 space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={st.value}
                  onChange={(e) => updateStat(st.id, { value: Number(e.target.value) || 0 })}
                  className="w-20 bg-bg border border-border px-2 py-1 text-sm focus:border-accent outline-none"
                />
                <input
                  value={st.suffix}
                  onChange={(e) => updateStat(st.id, { suffix: e.target.value })}
                  placeholder="+, %, h"
                  className="w-16 bg-bg border border-border px-2 py-1 text-sm focus:border-accent outline-none"
                />
                <input
                  value={st.label}
                  onChange={(e) => updateStat(st.id, { label: e.target.value })}
                  className="flex-1 bg-bg border border-border px-2 py-1 text-sm focus:border-accent outline-none"
                />
                <button
                  type="button"
                  onClick={() => setStats((prev) => prev.filter((x) => x.id !== st.id))}
                  className="p-1.5 border border-border invert-hover"
                  aria-label="Remove stat"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <label className="flex items-center gap-2 font-mono text-[10px] uppercase text-muted">
                <input
                  type="checkbox"
                  checked={Boolean(st.useLiveProjectCount)}
                  onChange={(e) =>
                    updateStat(st.id, { useLiveProjectCount: e.target.checked })
                  }
                />
                Auto-sync with live project count
              </label>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
