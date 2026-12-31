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
  Sparkles,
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
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { SiteDataProvider } from "@/context/SiteDataContext";

const SERVICES = [
  { id: "Website / Web App", icon: Globe, desc: "Custom Next.js site, portfolio, or web app" },
  { id: "E-Commerce Store", icon: ShoppingCart, desc: "Online shop, cart, orders & payments" },
  { id: "Google & Meta Ads", icon: Megaphone, desc: "Instagram, Facebook & Search ad campaigns" },
  { id: "SEO & Google Ranking", icon: Search, desc: "Technical SEO, local Bareilly & India ranking" },
  { id: "Custom Admin Panel", icon: LayoutDashboard, desc: "Edit site content & leads without code" },
  { id: "AI & Automation", icon: Cpu, desc: "Python bots, AI tools & smart workflows" },
  { id: "Buy Ready Build", icon: Tag, desc: "Purchase a ready-to-launch Codarafroj build" },
];

const GOALS = [
  { id: "Get More Leads & Calls", icon: PhoneCall, desc: "Turn visitors into WhatsApp / phone inquiries" },
  { id: "Sell Products Online", icon: ShoppingCart, desc: "Launch & scale direct online sales" },
  { id: "Rank Higher on Google", icon: TrendingUp, desc: "Organic traffic that compounds every month" },
  { id: "Launch a New Brand", icon: Rocket, desc: "Stand out online with a sharp digital presence" },
  { id: "Automate & Save Time", icon: Zap, desc: "Remove manual work with custom dashboards/AI" },
];

const TIMELINES = [
  { id: "ASAP (1–2 Weeks)", icon: Zap, desc: "Priority fast-track delivery" },
  { id: "This Month", icon: Clock, desc: "Balanced design, build & QA" },
  { id: "1–2 Months", icon: Calendar, desc: "Full custom platform or growth sprint" },
  { id: "Flexible", icon: Sparkles, desc: "Open to planning the best schedule" },
];

const BUDGETS = [
  { id: "Under ₹10,000", desc: "Starter landing page, ready build, or audit" },
  { id: "₹10,000 – ₹25,000", desc: "Custom website, SEO setup, or ad launch" },
  { id: "₹25,000 – ₹60,000", desc: "Full-stack app, portal, or e-commerce" },
  { id: "₹60,000+ / Retainer", desc: "Complete Web + Ads + SEO growth partner" },
  { id: "Let's Discuss", desc: "Get a clear custom quote first" },
];

const EXTRAS = [
  "Technical SEO Setup",
  "Meta Pixel & Google Ads Tracking",
  "Custom Admin CMS Panel",
  "Mobile App-Feel (PWA)",
  "Domain & Cloud Deployment",
  "WhatsApp Lead Integration",
  "High-Converting Copywriting",
  "AI Feature / Automation",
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
  const [extras, setExtras] = useState<string[]>(["Technical SEO Setup"]);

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
            `Interactive booking: ${service} — Goal: ${goal}, Timeline: ${timeline}, Budget: ${budget}`,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Could not submit your order. Please try again.");
        return;
      }
      setOrderResult({
        orderCode: data.orderCode || "CA-NEW",
        encrypted: Boolean(data.encrypted),
      });
    } catch {
      setError("Network error — please try again or email codarafroj@gmail.com.");
    } finally {
      setSubmitting(false);
    }
  }

  const progress = orderResult ? 100 : ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-bg text-fg relative overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[85vw] max-w-[980px] h-[420px] rounded-full blur-[130px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(233,255,79,0.5) 0%, rgba(56,189,248,0.2) 55%, transparent 75%)",
        }}
      />

      <Navbar />

      <main className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 pt-28 md:pt-32 pb-28 md:pb-20">
        {/* Header strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-accent mb-2">
              <Sparkles size={12} /> Interactive Project Studio
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.04em]">
              Build your brief in 60 seconds.
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-accent/35 text-accent bg-accent/5">
            <ShieldCheck size={12} /> AES-256 Encrypted
          </span>
        </div>

        {/* Smooth progress bar */}
        <div className="mb-8">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2">
            <span>
              {orderResult ? "Order Confirmed" : `Step ${step + 1} of ${TOTAL_STEPS}`}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#e9ff4f] via-[#67e8f9] to-[#34d399]"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </div>
        </div>

        {orderResult ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="rounded-[32px] border border-accent/40 bg-gradient-to-br from-accent/10 via-[#0d0d0d] to-[#080808] p-8 md:p-12 text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-accent text-accent-fg flex items-center justify-center mx-auto">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent mb-2">
                Order ID · {orderResult.orderCode}
              </p>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-[-0.04em] mb-3">
                You&apos;re booked in, {name.split(" ")[0] || "friend"}.
              </h2>
              <p className="text-fg-dim text-sm md:text-base max-w-lg mx-auto">
                Your brief is safely delivered to Codarafroj&apos;s admin control panel
                {orderResult.encrypted ? " (AES-256-GCM encrypted)" : ""}. Expect a reply within
                24 hours.
              </p>
            </div>

            <div className="max-w-md mx-auto rounded-2xl border border-white/12 bg-bg/70 p-5 text-left font-mono text-xs space-y-2 text-fg-dim">
              <div className="flex justify-between gap-4">
                <span className="text-muted">Service</span>
                <span className="text-fg text-right">{service}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">Goal</span>
                <span className="text-fg text-right">{goal}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">Timeline</span>
                <span className="text-fg text-right">{timeline}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">Budget</span>
                <span className="text-accent text-right">{budget}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/"
                className="px-7 py-3.5 rounded-full bg-accent text-accent-fg font-mono font-bold text-xs uppercase tracking-[0.18em]"
              >
                Back to Showcase
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOrderResult(null);
                  setStep(0);
                  setMessage("");
                }}
                className="px-7 py-3.5 rounded-full border border-white/20 font-mono text-xs uppercase tracking-[0.18em] hover:border-white/50 cursor-pointer"
              >
                Submit Another
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="rounded-[28px] md:rounded-[34px] border border-white/12 bg-[#0c0c0c]/90 backdrop-blur-2xl p-6 sm:p-8 md:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      What do you want to build or grow?
                    </h2>
                    <p className="text-sm text-muted mt-1">
                      Tap a card to select your primary service.
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {SERVICES.map(({ id, icon: Icon, desc }) => {
                      const active = service === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setService(id);
                            next();
                          }}
                          className={`group text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                            active
                              ? "border-accent bg-accent/10 text-white"
                              : "border-white/10 bg-white/[0.02] hover:border-white/30"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <Icon size={20} className={active ? "text-accent" : "text-fg-dim"} />
                            {active && <Check size={16} className="text-accent" />}
                          </div>
                          <div className="font-display font-bold text-lg mb-1">{id}</div>
                          <div className="text-xs text-fg-dim">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      What&apos;s your #1 goal?
                    </h2>
                    <p className="text-sm text-muted mt-1">
                      Helps me architect the exact right solution for {service}.
                    </p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {GOALS.map(({ id, icon: Icon, desc }) => {
                      const active = goal === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setGoal(id);
                            next();
                          }}
                          className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                            active
                              ? "border-accent bg-accent/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/30"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <Icon size={20} className={active ? "text-accent" : "text-fg-dim"} />
                            {active && <Check size={16} className="text-accent" />}
                          </div>
                          <div className="font-display font-bold text-lg mb-1">{id}</div>
                          <div className="text-xs text-fg-dim">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      When would you like to launch?
                    </h2>
                    <p className="text-sm text-muted mt-1">Pick your ideal pace.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {TIMELINES.map(({ id, icon: Icon, desc }) => {
                      const active = timeline === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setTimeline(id);
                            next();
                          }}
                          className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                            active
                              ? "border-accent bg-accent/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/30"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <Icon size={20} className={active ? "text-accent" : "text-fg-dim"} />
                            {active && <Check size={16} className="text-accent" />}
                          </div>
                          <div className="font-display font-bold text-lg mb-1">{id}</div>
                          <div className="text-xs text-fg-dim">{desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      Estimated budget range?
                    </h2>
                    <p className="text-sm text-muted mt-1">
                      Transparent options — zero hidden fees.
                    </p>
                  </div>
                  <div className="grid gap-2.5">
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
                          className={`text-left px-5 py-4 rounded-2xl border flex items-center justify-between gap-4 transition-all cursor-pointer ${
                            active
                              ? "border-accent bg-accent/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/30"
                          }`}
                        >
                          <div>
                            <div className="font-display font-bold text-lg text-fg">{id}</div>
                            <div className="text-xs text-fg-dim">{desc}</div>
                          </div>
                          {active && <Check size={18} className="text-accent flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      Add any power-ups?
                    </h2>
                    <p className="text-sm text-muted mt-1">
                      Toggle as many extras as you want (optional).
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {EXTRAS.map((item) => {
                      const active = extras.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleExtra(item)}
                          className={`inline-flex items-center gap-2 px-4 py-3 rounded-full border font-mono text-xs transition-all cursor-pointer ${
                            active
                              ? "bg-accent text-accent-fg border-accent font-semibold"
                              : "border-white/15 text-fg-dim hover:border-white/40"
                          }`}
                        >
                          {active && <Check size={13} />}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.form
                  key="step-5"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      Where should I send your plan?
                    </h2>
                    <p className="text-sm text-muted mt-1">
                      Encrypted end-to-end on the server before storing.
                    </p>
                  </div>

                  {/* Honeypot anti-bot field */}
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

                  {/* Mini selection summary */}
                  <div className="flex flex-wrap gap-2 pb-2">
                    <span className="px-3 py-1 rounded-full bg-accent/15 text-accent font-mono text-[10px] uppercase">
                      {service}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-white/15 font-mono text-[10px] uppercase text-fg-dim">
                      {goal}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-white/15 font-mono text-[10px] uppercase text-fg-dim">
                      {timeline}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-white/15 font-mono text-[10px] uppercase text-fg-dim">
                      {budget}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      placeholder="Your Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl bg-bg border border-white/15 px-4 py-3.5 text-sm focus:border-accent outline-none"
                    />
                    <input
                      type="email"
                      required
                      maxLength={160}
                      placeholder="Your Email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl bg-bg border border-white/15 px-4 py-3.5 text-sm focus:border-accent outline-none"
                    />
                    <input
                      type="tel"
                      maxLength={30}
                      placeholder="WhatsApp / Phone (optional)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl bg-bg border border-white/15 px-4 py-3.5 text-sm focus:border-accent outline-none"
                    />
                    <input
                      type="text"
                      maxLength={120}
                      placeholder="Business / Brand Name (optional)"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full rounded-xl bg-bg border border-white/15 px-4 py-3.5 text-sm focus:border-accent outline-none"
                    />
                  </div>

                  <textarea
                    rows={4}
                    required
                    minLength={5}
                    maxLength={3000}
                    placeholder="Share a quick idea, link, or goal for your project *"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl bg-bg border border-white/15 px-4 py-3.5 text-sm focus:border-accent outline-none resize-none"
                  />

                  {error && (
                    <p className="font-mono text-xs text-rose-300 border border-rose-400/30 bg-rose-500/10 rounded-xl px-4 py-3">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={back}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 font-mono text-xs uppercase tracking-wider hover:border-white/40 cursor-pointer"
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-accent-fg font-mono font-bold text-xs uppercase tracking-[0.18em] hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    >
                      <Sparkles size={14} />
                      {submitting ? "Encrypting & Booking…" : "Confirm Order"}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Navigation controls for steps 0–4 */}
            {step < 5 && (
              <div className="flex items-center justify-between gap-3 mt-8 pt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={back}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 font-mono text-xs uppercase tracking-wider hover:border-white/40 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowLeft size={14} /> Back
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent text-accent-fg font-mono font-bold text-xs uppercase tracking-wider hover:opacity-90 cursor-pointer"
                >
                  Continue <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function BookStudioClient() {
  return (
    <SiteDataProvider>
      <Suspense
        fallback={
          <div className="min-h-screen bg-bg flex items-center justify-center font-mono text-xs uppercase tracking-widest text-muted">
            Loading booking studio…
          </div>
        }
      >
        <BookStudioInner />
      </Suspense>
    </SiteDataProvider>
  );
}
