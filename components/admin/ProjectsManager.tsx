"use client";

import { useEffect, useState } from "react";
import {
  Trash2,
  Pencil,
  Plus,
  Upload,
  X,
  Star,
  Loader2,
  Tag,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { subscribeToProjects, createProject, updateProject, deleteProject } from "@/lib/projects";
import { uploadProjectImage } from "@/lib/uploadImage";
import { projectInputSchema } from "@/lib/security";
import type { Project, ProjectInput } from "@/lib/types";

const EMPTY_FORM: ProjectInput = {
  title: "",
  description: "",
  tags: [],
  category: "Web App",
  imageUrl: "",
  sourceUrl: "",
  liveUrl: "",
  featured: false,
  order: 0,
  forSale: false,
  price: "",
};

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectInput>(EMPTY_FORM);
  const [tagsText, setTagsText] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToProjects(
      (list) => {
        setProjects(list);
        setLoading(false);
      },
      (e) => {
        setError(e.message);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  function resetForm() {
    setForm({ ...EMPTY_FORM, order: projects.length });
    setTagsText("");
    setEditingId(null);
  }

  function startEdit(project: Project) {
    setForm({
      title: project.title,
      description: project.description,
      tags: project.tags,
      category: project.category || "",
      imageUrl: project.imageUrl,
      sourceUrl: project.sourceUrl || "",
      liveUrl: project.liveUrl || "",
      featured: project.featured,
      order: project.order,
      forSale: project.forSale || false,
      price: project.price || "",
    });
    setTagsText(project.tags.join(", "));
    setEditingId(project.id);
    setShowForm(true);
    setError(null);
    setNotice(null);
  }

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const url = await uploadProjectImage(file);
      setForm((f) => ({ ...f, imageUrl: url }));
      setNotice("Image uploaded to GitHub successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const candidate = {
      ...form,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    const parsed = projectInputSchema.safeParse(candidate);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Please check all fields.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateProject(editingId, parsed.data);
        setNotice("Project updated live.");
      } else {
        await createProject(parsed.data);
        setNotice("Project published live.");
      }
      resetForm();
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    setError(null);
    setNotice(null);
    setDeletingId(id);
    try {
      await deleteProject(id);
      setNotice("Project deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete project.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleMove(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= projects.length) return;
    const a = projects[index];
    const b = projects[target];
    setError(null);
    try {
      await Promise.all([
        updateProject(a.id, { order: target }),
        updateProject(b.id, { order: index }),
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reorder projects.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display font-bold text-2xl text-fg">
            Projects ({projects.length})
          </h2>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mt-1">
            Add, reorder, edit, or mark builds for sale — updates live on the site.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setError(null);
            setNotice(null);
            setShowForm((s) => !s);
          }}
          className="flex items-center gap-2 px-4 py-2.5 bg-accent text-accent-fg font-mono font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
        >
          {showForm ? <X size={14} /> : <Plus size={14} />}
          {showForm ? "Close" : "Add Project"}
        </button>
      </div>

      {error && (
        <p className="text-fg text-xs font-mono mb-4 border border-border-strong bg-surface px-4 py-3">
          Error: {error}
        </p>
      )}
      {notice && (
        <p className="text-accent text-xs font-mono mb-4 border border-accent/40 bg-surface px-4 py-3">
          {notice}
        </p>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="card-frame p-6 mb-8 space-y-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
            {editingId ? "Edit Project" : "New Project"}
          </h3>

          <div className="grid sm:grid-cols-[1.5fr_1fr] gap-4">
            <div>
              <label className="block font-mono text-[11px] text-muted uppercase mb-1">Title</label>
              <input
                required
                maxLength={120}
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-muted uppercase mb-1">
                Category
              </label>
              <input
                maxLength={60}
                value={form.category || ""}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                placeholder="Web + AI / Growth System"
                className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Description
            </label>
            <textarea
              required
              rows={3}
              maxLength={1000}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none resize-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-1">
              Tags (comma separated)
            </label>
            <input
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="Next.js, SEO, Meta Ads, Firebase"
              className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-muted uppercase mb-1">
                Source URL (optional)
              </label>
              <input
                value={form.sourceUrl || ""}
                onChange={(e) => setForm((f) => ({ ...f, sourceUrl: e.target.value }))}
                placeholder="https://github.com/..."
                className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-muted uppercase mb-1">
                Live URL (optional)
              </label>
              <input
                value={form.liveUrl || ""}
                onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] text-muted uppercase mb-2">
              Image (optional — upload PNG/JPG/WebP/GIF max 5 MB, or paste URL)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 px-4 py-2 border border-border cursor-pointer hover:border-accent transition-colors text-xs font-mono uppercase">
                {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                {uploading ? "Uploading…" : "Upload Image"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
              <input
                value={form.imageUrl}
                onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                placeholder="https://... (optional)"
                className="flex-1 min-w-[200px] bg-bg border border-border px-3 py-2 text-xs font-mono focus:border-accent outline-none"
              />
              {form.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={form.imageUrl}
                  alt="preview"
                  className="w-14 h-14 object-cover border border-border"
                />
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-border">
            <label className="flex items-center gap-2 font-mono text-xs uppercase text-fg-dim">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              />
              Featured (2-col wide)
            </label>
            <label className="flex items-center gap-2 font-mono text-xs uppercase text-fg-dim">
              <input
                type="checkbox"
                checked={Boolean(form.forSale)}
                onChange={(e) => setForm((f) => ({ ...f, forSale: e.target.checked }))}
              />
              <Tag size={12} /> For Sale
            </label>
            <div className="flex items-center gap-2">
              <label className="font-mono text-xs uppercase text-muted">Order</label>
              <input
                type="number"
                min={0}
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) || 0 }))}
                className="w-20 bg-bg border border-border px-2 py-1 text-sm focus:border-accent outline-none"
              />
            </div>
          </div>

          {form.forSale && (
            <div>
              <label className="block font-mono text-[11px] text-muted uppercase mb-1">
                Price badge
              </label>
              <input
                value={form.price || ""}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                placeholder="₹4,999 or Starts at ₹9,999"
                className="w-full bg-bg border border-border px-3 py-2 text-sm focus:border-accent outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={saving || uploading}
            className="px-6 py-2.5 bg-accent text-accent-fg font-mono font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {saving ? "Saving…" : editingId ? "Update Project" : "Publish Project"}
          </button>
        </form>
      )}

      {loading ? (
        <p className="font-mono text-xs text-muted py-6">Loading projects…</p>
      ) : projects.length === 0 ? (
        <div className="card-frame p-8 text-center">
          <p className="text-fg-dim text-sm mb-2">No live Firestore projects yet.</p>
          <p className="font-mono text-xs text-muted">
            Public visitors see seed data until you publish your first real build above.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {projects.map((p, idx) => (
            <div key={p.id} className="card-frame p-4 flex items-center gap-4">
              {p.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  className="w-14 h-14 object-cover border border-border flex-shrink-0"
                />
              ) : (
                <div className="w-14 h-14 border border-border flex items-center justify-center font-display font-bold text-lg text-muted flex-shrink-0">
                  {p.title.slice(0, 2).toUpperCase()}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-fg truncate">{p.title}</h4>
                  {p.featured && (
                    <Star size={12} className="text-accent flex-shrink-0" fill="currentColor" />
                  )}
                  {p.forSale && (
                    <span className="text-[10px] font-mono border border-accent/50 text-accent px-1.5 py-0.5 flex-shrink-0">
                      {p.price || "For Sale"}
                    </span>
                  )}
                </div>
                <p className="text-muted text-xs truncate font-mono mt-0.5">
                  {p.category ? `${p.category} · ` : ""}
                  {p.tags.join(" · ")}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 border border-border hover:border-accent disabled:opacity-30 transition-colors"
                  aria-label={`Move ${p.title} up`}
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === projects.length - 1}
                  className="p-2 border border-border hover:border-accent disabled:opacity-30 transition-colors"
                  aria-label={`Move ${p.title} down`}
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(p)}
                  className="p-2 border border-border hover:border-accent transition-colors"
                  aria-label={`Edit ${p.title}`}
                >
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  disabled={deletingId === p.id}
                  className="p-2 border border-border hover:border-fg invert-hover transition-colors disabled:opacity-40"
                  aria-label={`Delete ${p.title}`}
                >
                  {deletingId === p.id ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <Trash2 size={13} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
