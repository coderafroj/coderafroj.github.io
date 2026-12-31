"use client";

import { useCallback, useEffect, useState } from "react";
import { ShieldCheck, RefreshCw, Trash2, CheckCircle2, Mail, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { InquiryItem } from "@/lib/types";

export default function InquiriesInbox() {
  const { user } = useAuth();
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fetchInquiries = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/inquiries", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to load encrypted inbox.");
      }
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load inquiries.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch("/api/admin/inquiries", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || "Failed to load encrypted inbox.");
        }
        if (!cancelled) {
          setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load inquiries.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function toggleRead(item: InquiryItem) {
    if (!user) return;
    setBusyId(item.id);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: item.id, read: !item.read }),
      });
      if (!res.ok) throw new Error("Could not update inquiry status.");
      setInquiries((prev) =>
        prev.map((x) => (x.id === item.id ? { ...x, read: !x.read } : x))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteInquiry(id: string) {
    if (!user || !confirm("Permanently delete this lead?")) return;
    setBusyId(id);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/inquiries", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("Could not delete inquiry.");
      setInquiries((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-fg flex items-center gap-2">
            Encrypted Inbox ({inquiries.length})
            <ShieldCheck size={18} className="text-accent" />
          </h2>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mt-1">
            AES-256-GCM decrypted server-side strictly for your verified admin session.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchInquiries}
          className="flex items-center gap-2 px-4 py-2 border border-border font-mono text-xs uppercase hover:border-accent transition-colors"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {error && (
        <div className="border border-border-strong bg-surface p-4 font-mono text-xs text-fg-dim">
          {error}
        </div>
      )}

      {loading ? (
        <p className="font-mono text-xs text-muted py-6">Decrypting inquiries…</p>
      ) : inquiries.length === 0 && !error ? (
        <div className="card-frame p-8 text-center">
          <p className="text-fg-dim text-sm mb-1">No leads stored yet.</p>
          <p className="font-mono text-xs text-muted">
            Once ENCRYPTION_KEY + Firebase Admin env vars are set, contact submissions appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {inquiries.map((item) => (
            <div
              key={item.id}
              className={`card-frame p-5 space-y-3 ${
                !item.read ? "border-l-2 border-l-accent" : "opacity-80"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-fg">{item.name}</h4>
                    <span className="font-mono text-[10px] border border-border px-2 py-0.5 text-fg-dim">
                      {item.service}
                    </span>
                    <span className="font-mono text-[10px] border border-border px-2 py-0.5 text-muted">
                      {item.budget}
                    </span>
                    {item.encrypted && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
                        <ShieldCheck size={11} /> AES-256
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs text-muted mt-1">
                    {item.email} ·{" "}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : "Unknown date"}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(
                      `Re: ${item.service} — Codarafroj`
                    )}`}
                    className="p-2 border border-border hover:border-accent transition-colors"
                    aria-label={`Reply to ${item.name}`}
                  >
                    <Mail size={13} />
                  </a>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => toggleRead(item)}
                    className="p-2 border border-border hover:border-accent transition-colors"
                    aria-label={item.read ? "Mark unread" : "Mark read"}
                  >
                    <CheckCircle2
                      size={13}
                      className={item.read ? "text-accent" : "text-muted"}
                    />
                  </button>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => deleteInquiry(item.id)}
                    className="p-2 border border-border invert-hover transition-colors"
                    aria-label="Delete inquiry"
                  >
                    {busyId === item.id ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Trash2 size={13} />
                    )}
                  </button>
                </div>
              </div>

              <p className="text-sm text-fg-dim leading-relaxed whitespace-pre-wrap border-t border-border pt-3">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
