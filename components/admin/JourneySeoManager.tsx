"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { JourneyItem, SiteConfig, SocialLink } from "@/lib/types";

interface Props {
  config: SiteConfig;
  saving: boolean;
  onSave: (next: SiteConfig) => Promise<void>;
}

export default function JourneySeoManager({ config, saving, onSave }: Props) {
  const [journeySection, setJourneySection] = useState(config.journeySection);
  const [journey, setJourney] = useState<JourneyItem[]>(config.journey);
  const [contact, setContact] = useState(config.contact);
  const [seo, setSeo] = useState(config.seo);
  const [keywordsText, setKeywordsText] = useState(config.seo.keywords.join(", "));
  const [footerText, setFooterText] = useState(config.footerText);

  function addJourney() {
    setJourney((prev) => [
      ...prev,
      { id: `j-${Date.now()}`, role: "Milestone", title: "New Step", text: "What happened here." },
    ]);
  }

  function addSocial() {
    setContact((c) => ({
      ...c,
      socials: [
        ...c.socials,
        { id: `soc-${Date.now()}`, platform: "website", label: "Link", url: "https://" },
      ],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave({
      ...config,
      journeySection,
      journey,
      contact,
      seo: {
        ...seo,
        keywords: keywordsText
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      },
      footerText,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-fg">Journey, Contact & SEO</h2>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mt-1">
            Control your story timeline, email, social links, footer, and search metadata.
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

      {/* Journey */}
      <div className="card-frame p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            01 / Journey Timeline
          </h3>
          <button
            type="button"
            onClick={addJourney}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-border font-mono text-xs uppercase hover:border-accent"
          >
            <Plus size={13} /> Add Item
          </button>
        </div>
        <textarea
          rows={2}
          value={journeySection.intro}
          onChange={(e) => setJourneySection((j) => ({ ...j, intro: e.target.value }))}
          className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none resize-none"
        />
        <div className="grid gap-3">
          {journey.map((item) => (
            <div key={item.id} className="border border-border p-4 space-y-2">
              <div className="flex gap-2">
                <input
                  value={item.role}
                  onChange={(e) =>
                    setJourney((prev) =>
                      prev.map((x) => (x.id === item.id ? { ...x, role: e.target.value } : x))
                    )
                  }
                  placeholder="Role / Era"
                  className="w-1/3 bg-bg border border-border px-2.5 py-1.5 text-xs font-mono focus:border-accent outline-none"
                />
                <input
                  value={item.title}
                  onChange={(e) =>
                    setJourney((prev) =>
                      prev.map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x))
                    )
                  }
                  placeholder="Title"
                  className="flex-1 bg-bg border border-border px-2.5 py-1.5 text-sm focus:border-accent outline-none"
                />
                <button
                  type="button"
                  onClick={() => setJourney((prev) => prev.filter((x) => x.id !== item.id))}
                  className="p-2 border border-border invert-hover"
                  aria-label="Delete timeline item"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <textarea
                rows={2}
                value={item.text}
                onChange={(e) =>
                  setJourney((prev) =>
                    prev.map((x) => (x.id === item.id ? { ...x, text: e.target.value } : x))
                  )
                }
                className="w-full bg-bg border border-border px-2.5 py-1.5 text-sm focus:border-accent outline-none resize-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Socials */}
      <div className="card-frame p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            02 / Contact & Social Links
          </h3>
          <button
            type="button"
            onClick={addSocial}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-border font-mono text-xs uppercase hover:border-accent"
          >
            <Plus size={13} /> Add Social
          </button>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <input
            type="email"
            value={contact.email}
            onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
            placeholder="Contact email"
            className="bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
          <input
            value={contact.location}
            onChange={(e) => setContact((c) => ({ ...c, location: e.target.value }))}
            placeholder="Location"
            className="bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
          <input
            value={contact.responseTime}
            onChange={(e) => setContact((c) => ({ ...c, responseTime: e.target.value }))}
            placeholder="Response time"
            className="bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
          />
        </div>

        <div className="grid gap-2">
          {contact.socials.map((soc) => (
            <div key={soc.id} className="flex flex-wrap sm:flex-nowrap gap-2">
              <select
                value={soc.platform}
                onChange={(e) =>
                  setContact((c) => ({
                    ...c,
                    socials: c.socials.map((x) =>
                      x.id === soc.id
                        ? { ...x, platform: e.target.value as SocialLink["platform"] }
                        : x
                    ),
                  }))
                }
                className="bg-bg border border-border px-2 py-1.5 font-mono text-xs focus:border-accent outline-none"
              >
                <option value="github">GitHub</option>
                <option value="linkedin">LinkedIn</option>
                <option value="x">X / Twitter</option>
                <option value="instagram">Instagram</option>
                <option value="website">Website</option>
              </select>
              <input
                value={soc.label}
                onChange={(e) =>
                  setContact((c) => ({
                    ...c,
                    socials: c.socials.map((x) =>
                      x.id === soc.id ? { ...x, label: e.target.value } : x
                    ),
                  }))
                }
                placeholder="Label"
                className="w-28 bg-bg border border-border px-2.5 py-1.5 text-sm focus:border-accent outline-none"
              />
              <input
                value={soc.url}
                onChange={(e) =>
                  setContact((c) => ({
                    ...c,
                    socials: c.socials.map((x) =>
                      x.id === soc.id ? { ...x, url: e.target.value } : x
                    ),
                  }))
                }
                placeholder="https://..."
                className="flex-1 bg-bg border border-border px-2.5 py-1.5 text-xs font-mono focus:border-accent outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setContact((c) => ({
                    ...c,
                    socials: c.socials.filter((x) => x.id !== soc.id),
                  }))
                }
                className="p-2 border border-border invert-hover"
                aria-label="Remove social link"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* SEO */}
      <div className="card-frame p-6 space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
          03 / SEO & Footer
        </h3>
        <input
          value={seo.title}
          onChange={(e) => setSeo((s) => ({ ...s, title: e.target.value }))}
          placeholder="Meta title"
          className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
        />
        <textarea
          rows={2}
          value={seo.description}
          onChange={(e) => setSeo((s) => ({ ...s, description: e.target.value }))}
          placeholder="Meta description"
          className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none resize-none"
        />
        <textarea
          rows={2}
          value={keywordsText}
          onChange={(e) => setKeywordsText(e.target.value)}
          placeholder="SEO keywords (comma separated)"
          className="w-full bg-bg border border-border px-3 py-2 font-mono text-xs focus:border-accent outline-none resize-none"
        />
        <input
          value={footerText}
          onChange={(e) => setFooterText(e.target.value)}
          placeholder="Footer tagline"
          className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
        />
      </div>
    </form>
  );
}
