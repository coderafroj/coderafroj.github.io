"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ShieldCheck,
  RefreshCw,
  Trash2,
  CheckCircle2,
  Mail,
  Phone,
  Loader2,
  Clock,
  Target,
  Building2,
  Send,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { InquiryItem, OrderStatus } from "@/lib/types";

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "review", label: "In Review" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export default function InquiriesInbox() {
  const { user } = useAuth();
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tgStatus, setTgStatus] = useState<string | null>(null);
  const [testingTg, setTestingTg] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function testTelegram() {
    if (!user) return;
    setTestingTg(true);
    setTgStatus(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/telegram-test", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Telegram test failed.");
      setTgStatus("Test message sent to your Telegram bot.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Telegram test failed.");
    } finally {
      setTestingTg(false);
    }
  }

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
        throw new Error(data.error || "Failed to load encrypted orders.");
      }
      setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load orders.");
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
          throw new Error(data.error || "Failed to load encrypted orders.");
        }
        if (!cancelled) {
          setInquiries(Array.isArray(data.inquiries) ? data.inquiries : []);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load orders.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function patchOrder(
    id: string,
    body: { read?: boolean; status?: OrderStatus }
  ) {
    if (!user) return;
    setBusyId(id);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, ...body }),
      });
      if (!res.ok) throw new Error("Could not update order.");
      setInquiries((prev) =>
        prev.map((x) => (x.id === id ? { ...x, ...body } : x))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function deleteInquiry(id: string) {
    if (!user || !confirm("Permanently delete this order?")) return;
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
      if (!res.ok) throw new Error("Could not delete order.");
      setInquiries((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setBusyId(null);
    }
  }

  const visible = inquiries.filter((i) =>
    statusFilter === "all" ? true : i.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-fg flex items-center gap-2">
            Orders &amp; Leads ({inquiries.length})
            <ShieldCheck size={18} className="text-accent" />
          </h2>
          <p className="font-mono text-[11px] text-muted uppercase tracking-wider mt-1">
            All /book project orders decrypted server-side via AES-256-GCM.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={testingTg}
            onClick={testTelegram}
            className="flex items-center gap-2 px-4 py-2 border border-border font-mono text-xs uppercase hover:border-accent transition-colors disabled:opacity-60"
          >
            {testingTg ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
            Test Telegram
          </button>
          <button
            type="button"
            onClick={fetchInquiries}
            className="flex items-center gap-2 px-4 py-2 border border-border font-mono text-xs uppercase hover:border-accent transition-colors"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>
      </div>

      {tgStatus && (
        <div className="border border-accent/40 bg-surface p-3.5 font-mono text-xs text-accent">
          {tgStatus}
        </div>
      )}

      {/* Status filter pills */}
      <div className="flex flex-wrap gap-2">
        {(["all", "new", "review", "active", "completed"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
              statusFilter === s
                ? "bg-accent text-accent-fg font-bold"
                : "border border-border text-muted hover:text-fg"
            }`}
          >
            {s === "all" ? `All (${inquiries.length})` : s}
          </button>
        ))}
      </div>

      {error && (
        <div className="border border-border-strong bg-surface p-4 font-mono text-xs text-fg-dim">
          {error}
        </div>
      )}

      {loading ? (
        <p className="font-mono text-xs text-muted py-6">Decrypting orders…</p>
      ) : visible.length === 0 && !error ? (
        <div className="card-frame p-8 text-center">
          <p className="text-fg-dim text-sm mb-1">No orders in this filter yet.</p>
          <p className="font-mono text-xs text-muted">
            Once ENCRYPTION_KEY + Firebase Admin env vars are set, /book orders appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {visible.map((item) => (
            <div
              key={item.id}
              className={`card-frame p-5 md:p-6 space-y-4 ${
                !item.read ? "border-l-2 border-l-accent" : "opacity-85"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-accent text-accent-fg">
                      {item.orderCode}
                    </span>
                    <h4 className="font-display font-bold text-lg text-fg">{item.name}</h4>
                    {item.brandName && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-fg-dim border border-border px-2 py-0.5 rounded">
                        <Building2 size={10} /> {item.brandName}
                      </span>
                    )}
                    {item.encrypted && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-accent">
                        <ShieldCheck size={11} /> AES-256
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-xs text-muted">
                    {item.email}
                    {item.phone ? ` · ${item.phone}` : ""} ·{" "}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : "Unknown date"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Order status"
                    disabled={busyId === item.id}
                    value={item.status}
                    onChange={(e) =>
                      patchOrder(item.id, { status: e.target.value as OrderStatus })
                    }
                    className="bg-bg border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase focus:border-accent outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {item.phone && (
                    <a
                      href={`tel:${item.phone.replace(/[^+\d]/g, "")}`}
                      className="p-2 border border-border hover:border-accent transition-colors"
                      aria-label={`Call ${item.name}`}
                    >
                      <Phone size={13} />
                    </a>
                  )}
                  <a
                    href={`mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(
                      `Re: ${item.orderCode} — ${item.service} (Codarafroj)`
                    )}`}
                    className="p-2 border border-border hover:border-accent transition-colors"
                    aria-label={`Email ${item.name}`}
                  >
                    <Mail size={13} />
                  </a>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => patchOrder(item.id, { read: !item.read })}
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
                    aria-label="Delete order"
                  >
                    {busyId === item.id ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Trash2 size={13} />
                    )}
                  </button>
                </div>
              </div>

              {/* Structured brief chips */}
              <div className="grid sm:grid-cols-4 gap-2 text-xs font-mono border-t border-b border-border py-3">
                <div>
                  <span className="text-[10px] text-muted uppercase block">Service</span>
                  <span className="text-fg">{item.service}</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted uppercase flex items-center gap-1">
                    <Target size={10} /> Goal
                  </span>
                  <span className="text-fg-dim">{item.goal}</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted uppercase flex items-center gap-1">
                    <Clock size={10} /> Timeline
                  </span>
                  <span className="text-fg-dim">{item.timeline}</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted uppercase block">Budget</span>
                  <span className="text-accent font-semibold">{item.budget}</span>
                </div>
              </div>

              {item.extras.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {item.extras.map((ext) => (
                    <span
                      key={ext}
                      className="font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full border border-border text-fg-dim"
                    >
                      + {ext}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-sm text-fg-dim leading-relaxed whitespace-pre-wrap">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
