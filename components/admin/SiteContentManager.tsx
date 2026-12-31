"use client";

import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { DEFAULT_SITE_CONFIG } from "@/lib/siteConfig";
import type { SiteConfig } from "@/lib/types";

interface Props {
  config: SiteConfig;
  saving: boolean;
  onSave: (next: SiteConfig) => Promise<void>;
}

export default function SiteContentManager({ config, saving, onSave }: Props) {
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [tagsText, setTagsText] = useState(config.hero.buildTags.join(", "));
  const [marqueeText, setMarqueeText] = useState(config.marqueeItems.join(", "));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: SiteConfig = {
      ...draft,
      hero: {
        ...draft.hero,
        buildTags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      },
      marqueeItems: marqueeText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };
    await onSave(next);
  }

  function handleResetDefaults() {
    if (!confirm("Reset Brand, Hero, and Marquee fields to studio defaults?")) return;
    setDraft((d) => ({
      ...d,
      brand: DEFAULT_SITE_CONFIG.brand,
      hero: DEFAULT_SITE_CONFIG.hero,
      marqueeItems: DEFAULT_SITE_CONFIG.marqueeItems,
    }));
    setTagsText(DEFAULT_SITE_CONFIG.hero.buildTags.join(", "));
    setMarqueeText(DEFAULT_SITE_CONFIG.marqueeItems.join(", "));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-fg">Brand & Hero</h2>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mt-1">
            Control wordmark font-flip speed, accent color, hero headline, bio, and terminal.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="flex items-center gap-2 px-3 py-2 border border-border font-mono text-xs uppercase hover:border-fg transition-colors"
          >
            <RotateCcw size={13} /> Defaults
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2 bg-accent text-accent-fg font-mono font-semibold text-xs uppercase tracking-wider hover:opacity-90 disabled:opacity-60"
          >
            <Save size={13} /> {saving ? "Saving…" : "Save Live"}
          </button>
        </div>
      </div>

      {/* Brand Wordmark */}
      <div className="card-frame p-6 space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
          01 / Brand Wordmark (anoma.ly-style flip)
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Brand Name
            </label>
            <input
              value={draft.brand.name}
              onChange={(e) =>
                setDraft((d) => ({ ...d, brand: { ...d.brand, name: e.target.value } }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Studio Label (Top Right)
            </label>
            <input
              value={draft.brand.creatorsLabel}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  brand: { ...d.brand, creatorsLabel: e.target.value },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Accent Theme
            </label>
            <select
              value={draft.brand.accentPreset}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  brand: { ...d.brand, accentPreset: e.target.value as "lime" | "mono" },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            >
              <option value="mono">Executive Monochrome (#f4f4f5)</option>
              <option value="lime">Warm Champagne Sand (#d4c5a9)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] text-muted uppercase mb-1">
            Tagline Under Wordmark
          </label>
          <input
            value={draft.brand.tagline}
            onChange={(e) =>
              setDraft((d) => ({ ...d, brand: { ...d.brand, tagline: e.target.value } }))
            }
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="flex items-center gap-2 font-mono text-xs uppercase text-fg-dim">
            <input
              type="checkbox"
              checked={draft.brand.flipEnabled}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  brand: { ...d.brand, flipEnabled: e.target.checked },
                }))
              }
            />
            Enable animated font-flip wordmark
          </label>
          <div className="flex items-center gap-2">
            <label className="font-mono text-xs uppercase text-muted">Flip speed (ms)</label>
            <input
              type="number"
              min={150}
              max={4000}
              step={20}
              value={draft.brand.flipIntervalMs}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  brand: { ...d.brand, flipIntervalMs: Number(e.target.value) || 420 },
                }))
              }
              className="w-24 bg-bg border border-border px-2 py-1 text-sm focus:border-accent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Hero Copy */}
      <div className="card-frame p-6 space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
          02 / Hero Section Copy
        </h3>
        <div>
          <label className="block font-mono text-[11px] text-muted uppercase mb-1">
            Availability Badge
          </label>
          <input
            value={draft.hero.availabilityBadge}
            onChange={(e) =>
              setDraft((d) => ({
                ...d,
                hero: { ...d.hero, availabilityBadge: e.target.value },
              }))
            }
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Headline Line 1
            </label>
            <input
              value={draft.hero.headlineLine1}
              onChange={(e) =>
                setDraft((d) => ({ ...d, hero: { ...d.hero, headlineLine1: e.target.value } }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Headline Accent Line
            </label>
            <input
              value={draft.hero.headlineAccent}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  hero: { ...d.hero, headlineAccent: e.target.value },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Headline Line 3
            </label>
            <input
              value={draft.hero.headlineLine2}
              onChange={(e) =>
                setDraft((d) => ({ ...d, hero: { ...d.hero, headlineLine2: e.target.value } }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] text-muted uppercase mb-1">Bio</label>
          <textarea
            rows={3}
            value={draft.hero.bio}
            onChange={(e) =>
              setDraft((d) => ({ ...d, hero: { ...d.hero, bio: e.target.value } }))
            }
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none resize-none"
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] text-muted uppercase mb-1">
            Build Tags (comma separated)
          </label>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Primary CTA Text
            </label>
            <input
              value={draft.hero.primaryCtaLabel}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  hero: { ...d.hero, primaryCtaLabel: e.target.value },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Primary CTA Link
            </label>
            <input
              value={draft.hero.primaryCtaHref}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  hero: { ...d.hero, primaryCtaHref: e.target.value },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Secondary CTA Text
            </label>
            <input
              value={draft.hero.secondaryCtaLabel}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  hero: { ...d.hero, secondaryCtaLabel: e.target.value },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Secondary CTA Link
            </label>
            <input
              value={draft.hero.secondaryCtaHref}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  hero: { ...d.hero, secondaryCtaHref: e.target.value },
                }))
              }
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>
        </div>
      </div>

      {/* Marquee & Terminal */}
      <div className="card-frame p-6 space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
          03 / Marquee Ticker & Terminal
        </h3>
        <div>
          <label className="block font-mono text-[11px] text-muted uppercase mb-1">
            Marquee Items (comma separated)
          </label>
          <input
            value={marqueeText}
            onChange={(e) => setMarqueeText(e.target.value)}
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>
        <div>
          <label className="block font-mono text-[11px] text-muted uppercase mb-1">
            Terminal Title
          </label>
          <input
            value={draft.hero.terminalTitle}
            onChange={(e) =>
              setDraft((d) => ({ ...d, hero: { ...d.hero, terminalTitle: e.target.value } }))
            }
            className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>
      </div>
    </form>
  );
}
