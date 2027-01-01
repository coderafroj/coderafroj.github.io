"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Globe,
  ShoppingCart,
  Megaphone,
  Search,
  LayoutDashboard,
  Cpu,
  Tag,
  TrendingUp,
  Rocket,
  PhoneCall,
  Clock,
  Zap,
  Calendar,
  X,
} from "lucide-react";
import { SiteDataProvider } from "@/context/SiteDataContext";

const SERVICES = [
  { id: "Website / Web App", short: "Website / App", icon: Globe, desc: "Next.js site or web app" },
  { id: "E-Commerce Store", short: "E-Commerce", icon: ShoppingCart, desc: "Shop, cart & orders" },
  { id: "Google & Meta Ads", short: "Meta & Google Ads", icon: Megaphone, desc: "Paid lead campaigns" },
  { id: "SEO & Google Ranking", short: "SEO Ranking", icon: Search, desc: "Google search growth" },
  { id: "Custom Admin Panel", short: "Admin Panel", icon: LayoutDashboard, desc: "No-code dashboard" },
  { id: "AI & Automation", short: "AI & Bots", icon: Cpu, desc: "Smart workflows" },
  { id: "Buy Ready Build", short: "Ready Build", icon: Tag, desc: "Launch pre-built app" },
];

const GOALS = [
  { id: "Get More Leads & Calls", short: "More Leads", icon: PhoneCall, desc: "WhatsApp & call inquiries" },
  { id: "Sell Products Online", short: "Online Sales", icon: ShoppingCart, desc: "Direct store checkout" },
  { id: "Rank Higher on Google", short: "Google Rank", icon: TrendingUp, desc: "Organic search traffic" },
  { id: "Launch a New Brand", short: "New Brand", icon: Rocket, desc: "Sharp digital presence" },
  { id: "Automate & Save Time", short: "Automate", icon: Zap, desc: "Save manual hours" },
];

const TIMELINES = [
  { id: "ASAP (1–2 Weeks)", short: "1–2 Weeks", icon: Zap, desc: "Fast-track delivery" },
  { id: "This Month", short: "This Month", icon: Clock, desc: "Balanced build & QA" },
  { id: "1–2 Months", short: "1–2 Months", icon: Calendar, desc: "Full custom platform" },
  { id: "Flexible", short: "Flexible", icon: ShieldCheck, desc: "Best pace together" },
];

const BUDGETS = [
  { id: "Under ₹10,000", desc: "Starter / ready build / audit" },
  { id: "₹10,000 – ₹25,000", desc: "Custom website, SEO or ads" },
  { id: "₹25,000 – ₹60,000", desc: "Full-stack app or e-commerce" },
  { id: "₹60,000+ / Retainer", desc: "Web + Ads + SEO partner" },
  { id: "Let's Discuss", desc: "Get a custom quote first" },
];

const EXTRAS = [
  "Technical SEO",
  "Meta / Google Tracking",
  "Admin CMS Panel",
  "Mobile App (PWA)",
  "Domain & Hosting",
  "WhatsApp Leads",
  "Copywriting",
  "AI Automation",
];

const TOTAL_STEPS = 6;

function BookStudioInner() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [step, setStep] = useState(initialService ? 1 : 0);
  const [service, setService] = useState(initialService || "Website / Web App");
  const [goal, setGoal] = useState("Get More Leads & Calls");
  const [timeline, setTimeline] = useState("This Month");
  const [budget, setBudget] = useState("₹10,000 – ₹25,000");
  const [extras, setExtras] = useState<string[]>(["Technical SEO"]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brandName, setBrandName] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    orderCode: string;
    encrypted: boolean;
    telegramSent: boolean;
  } | null>(null);

  function toggleExtra(item: string) {
    setExtras((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  function next() {
    setError(null);
    setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
  }

  function back() {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          brandName,
          service,
          goal,
          timeline,
          budget,
          extras,
          message:
            message.trim() ||
            `Order brief: ${service} · Goal: ${goal} · Timeline: ${timeline} · Budget: ${budget}`,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || `Server error (${res.status}). Please try again in a moment.`);
        return;
      }
      setOrderResult({
        orderCode: data.orderCode || "CA-NEW",
        encrypted: Boolean(data.encrypted),
        telegramSent: Boolean(data.telegramSent),
      });
    } catch {
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const progress = orderResult ? 100 : ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="h-[100svh] md:min-h-[100svh] md:h-auto flex flex-col bg-bg text-fg overflow-hidden md:overflow-visible">
      {/* Compact native-app top header (fits cleanly on mobile with zero bloat) */}
      <header className="flex-shrink-0 border-b border-white/8 bg-bg/95 backdrop-blur-xl px-4 md:px-8 h-14 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim hover:text-white transition-colors"
        >
          <X size={16} />
          <span>Exit</span>
        </Link>

        <div className="flex-1 max-w-xs mx-2">
          <div className="h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-white"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted tabular-nums">
          {orderResult ? "DONE" : `${step + 1}/${TOTAL_STEPS}`}
        </span>
      </header>

      {/* Main step area — fills remaining phone screen with ZERO scrolling */}
      <main className="flex-1 flex flex-col justify-between md:justify-center px-4 md:px-8 py-4 md:py-10 max-w-2xl w-full mx-auto overflow-hidden md:overflow-visible">
        {orderResult ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="my-auto rounded-3xl border border-white/12 bg-[#111114] p-6 md:p-10 text-center space-y-5"
          >
            <div className="w-12 h-12 rounded-full bg-white text-[#09090b] flex items-center justify-center mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted mb-1">
                Order · {orderResult.orderCode}
              </p>
              <h1 className="font-display font-bold text-2xl md:text-4xl tracking-[-0.03em] mb-2">
                Received, {name.split(" ")[0] || "thanks"}.
              </h1>
              <p className="text-fg-dim text-sm">
                {orderResult.telegramSent
                  ? "Sent straight to Telegram & saved to the Admin Panel."
                  : orderResult.encrypted
                  ? "Stored encrypted (AES-256-GCM) in the Admin Panel."
                  : "Submitted! Reply within 24 hours."}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-bg p-4 text-left font-mono text-[11px] space-y-1.5 text-fg-dim">
              <div className="flex justify-between gap-2">
                <span className="text-muted">Service</span>
                <span className="text-fg">{service}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted">Goal</span>
                <span className="text-fg">{goal}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted">Timeline</span>
                <span className="text-fg">{timeline}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted">Budget</span>
                <span className="text-white font-semibold">{budget}</span>
              </div>
            </div>

            <div className="flex gap-2.5 justify-center pt-1">
              <Link
                href="/"
                className="flex-1 sm:flex-none px-6 py-3 rounded-full bg-white text-[#09090b] font-mono font-bold text-xs uppercase tracking-[0.16em]"
              >
                Back Home
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOrderResult(null);
                  setStep(0);
                  setMessage("");
                }}
                className="flex-1 sm:flex-none px-6 py-3 rounded-full border border-white/15 font-mono text-xs uppercase tracking-[0.16em] cursor-pointer"
              >
                New Order
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="flex-1 flex flex-col justify-center min-h-0">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-1">
                        Step 1 of 6
                      </p>
                      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-tight">
                        What do you need?
                      </h1>
                    </div>

                    {/* 2-col compact grid fits all 7 options on one phone screen! */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {SERVICES.map(({ id, short, icon: Icon, desc }, i) => {
                        const active = service === id;
                        const spanFull = i === SERVICES.length - 1;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              setService(id);
                              next();
                            }}
                            className={`text-left p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer active:scale-[0.98] ${
                              spanFull ? "col-span-2 flex items-center gap-3" : ""
                            } ${
                              active
                                ? "border-white bg-white text-[#09090b]"
                                : "border-white/10 bg-[#111114] text-white hover:border-white/30"
                            }`}
                          >
                            <Icon
                              size={18}
                              className={`${spanFull ? "flex-shrink-0" : "mb-2"} ${
                                active ? "text-[#09090b]" : "text-zinc-300"
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="font-display font-bold text-sm leading-tight truncate">
                                {short}
                              </div>
                              <div
                                className={`text-[11px] leading-snug mt-0.5 truncate ${
                                  active ? "text-[#09090b]/70" : "text-muted"
                                }`}
                              >
                                {desc}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-1">
                        Step 2 of 6 · {service}
                      </p>
                      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-tight">
                        Main goal?
                      </h1>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {GOALS.map(({ id, short, icon: Icon, desc }, i) => {
                        const active = goal === id;
                        const spanFull = i === GOALS.length - 1;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              setGoal(id);
                              next();
                            }}
                            className={`text-left p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer active:scale-[0.98] ${
                              spanFull ? "col-span-2 flex items-center gap-3" : ""
                            } ${
                              active
                                ? "border-white bg-white text-[#09090b]"
                                : "border-white/10 bg-[#111114] text-white hover:border-white/30"
                            }`}
                          >
                            <Icon
                              size={18}
                              className={`${spanFull ? "flex-shrink-0" : "mb-2"} ${
                                active ? "text-[#09090b]" : "text-zinc-300"
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="font-display font-bold text-sm leading-tight truncate">
                                {short}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 truncate ${
                                  active ? "text-[#09090b]/70" : "text-muted"
                                }`}
                              >
                                {desc}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-1">
                        Step 3 of 6
                      </p>
                      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-tight">
                        Ideal launch timeline?
                      </h1>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {TIMELINES.map(({ id, short, icon: Icon, desc }) => {
                        const active = timeline === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              setTimeline(id);
                              next();
                            }}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer active:scale-[0.98] ${
                              active
                                ? "border-white bg-white text-[#09090b]"
                                : "border-white/10 bg-[#111114] text-white hover:border-white/30"
                            }`}
                          >
                            <Icon
                              size={18}
                              className={`mb-2.5 ${active ? "text-[#09090b]" : "text-zinc-300"}`}
                            />
                            <div className="font-display font-bold text-sm leading-tight">
                              {short}
                            </div>
                            <div
                              className={`text-[11px] mt-0.5 ${
                                active ? "text-[#09090b]/70" : "text-muted"
                              }`}
                            >
                              {desc}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-1">
                        Step 4 of 6
                      </p>
                      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-tight">
                        Estimated budget?
                      </h1>
                    </div>
                    <div className="grid gap-2">
                      {BUDGETS.map(({ id, desc }) => {
                        const active = budget === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => {
                              setBudget(id);
                              next();
                            }}
                            className={`text-left px-4 py-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer active:scale-[0.99] ${
                              active
                                ? "border-white bg-white text-[#09090b]"
                                : "border-white/10 bg-[#111114] text-white hover:border-white/30"
                            }`}
                          >
                            <div>
                              <div className="font-display font-bold text-base leading-tight">
                                {id}
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 ${
                                  active ? "text-[#09090b]/70" : "text-muted"
                                }`}
                              >
                                {desc}
                              </div>
                            </div>
                            {active && <Check size={16} className="flex-shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-1">
                        Step 5 of 6 · Optional
                      </p>
                      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-tight">
                        Select any extras
                      </h1>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {EXTRAS.map((item) => {
                        const active = extras.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleExtra(item)}
                            className={`inline-flex items-center justify-between gap-2 px-3.5 py-3.5 rounded-2xl border font-mono text-[11px] text-left transition-all cursor-pointer active:scale-[0.98] ${
                              active
                                ? "bg-white text-[#09090b] border-white font-semibold"
                                : "border-white/10 bg-[#111114] text-fg-dim hover:border-white/30"
                            }`}
                          >
                            <span className="leading-tight">{item}</span>
                            {active && <Check size={14} className="flex-shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.form
                    id="book-final-form"
                    key="step-5"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3"
                  >
                    <div className="mb-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted mb-1 flex items-center gap-1.5">
                        <ShieldCheck size={11} /> Step 6 of 6 · Encrypted + Telegram
                      </p>
                      <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-tight">
                        Where to reach you?
                      </h1>
                    </div>

                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden
                      className="hidden"
                    />

                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        placeholder="Your Name *"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl bg-[#111114] border border-white/12 px-3.5 py-3 text-sm focus:border-white outline-none"
                      />
                      <input
                        type="tel"
                        maxLength={30}
                        placeholder="WhatsApp / Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl bg-[#111114] border border-white/12 px-3.5 py-3 text-sm focus:border-white outline-none"
                      />
                    </div>

                    <input
                      type="email"
                      required
                      maxLength={160}
                      placeholder="Email Address *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl bg-[#111114] border border-white/12 px-3.5 py-3 text-sm focus:border-white outline-none"
                    />

                    <input
                      type="text"
                      maxLength={120}
                      placeholder="Business / Brand Name (optional)"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full rounded-xl bg-[#111114] border border-white/12 px-3.5 py-3 text-sm focus:border-white outline-none"
                    />

                    <textarea
                      rows={3}
                      required
                      minLength={5}
                      maxLength={3000}
                      placeholder="Short note about your project or goal *"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl bg-[#111114] border border-white/12 px-3.5 py-3 text-sm focus:border-white outline-none resize-none"
                    />

                    {error && (
                      <p className="font-mono text-[11px] text-rose-300 border border-rose-400/30 bg-rose-500/10 rounded-xl px-3.5 py-2.5">
                        {error}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Pinned bottom action bar (always visible on mobile with zero scroll!) */}
            <div className="flex-shrink-0 pt-4 mt-4 border-t border-white/10 safe-bottom flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-white/15 font-mono text-xs uppercase tracking-wider hover:border-white/40 disabled:opacity-30 cursor-pointer"
              >
                <ArrowLeft size={14} /> Back
              </button>

              {step < 5 ? (
                <button
                  type="button"
                  onClick={next}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-full bg-white text-[#09090b] font-mono font-bold text-xs uppercase tracking-[0.16em] hover:bg-zinc-200 cursor-pointer"
                >
                  Continue <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="submit"
                  form="book-final-form"
                  disabled={submitting}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-full bg-white text-[#09090b] font-mono font-bold text-xs uppercase tracking-[0.16em] hover:bg-zinc-200 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? "Sending…" : "Confirm Order"} <Check size={14} />
                </button>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default function BookStudioClient() {
  return (
    <SiteDataProvider>
      <Suspense
        fallback={
          <div className="min-h-[100svh] bg-bg flex items-center justify-center font-mono text-xs uppercase tracking-widest text-muted">
            Loading studio…
          </div>
        }
      >
        <BookStudioInner />
      </Suspense>
    </SiteDataProvider>
  );
}
