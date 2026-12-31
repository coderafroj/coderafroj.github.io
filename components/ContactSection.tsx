"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ShieldCheck, Globe, Mail, MapPin, Clock } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { useSiteData } from "@/context/SiteDataContext";
import { safeHref } from "@/lib/security";

function SocialIcon({ platform }: { platform: string }) {
  if (platform === "github") return <GithubIcon size={17} />;
  if (platform === "linkedin") return <LinkedinIcon size={17} />;
  if (platform === "x") return <XIcon size={17} />;
  return <Globe size={17} />;
}

export default function ContactSection() {
  const { config } = useSiteData();
  const { contact } = config;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Website / Web App");
  const [budget, setBudget] = useState("Flexible / Discuss");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, budget, message, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong — please try again.");
        return;
      }

      setStatus("sent");
      setFeedback(
        data.encrypted
          ? "Message received & stored encrypted (AES-256-GCM)."
          : "Message sent! I'll get back to you soon."
      );
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error — please try again or email directly.");
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto border-t border-border pt-10 grid lg:grid-cols-2 gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-muted block mb-3">
              {contact.index} / {contact.eyebrow}
            </span>
            <h2 className="font-display font-bold text-[clamp(2.3rem,5.2vw,4.6rem)] leading-[0.95] tracking-[-0.045em] text-fg mb-5">
              {contact.title}{" "}
              <span className="italic font-light text-accent">{contact.titleAccent}</span>
            </h2>
            <p className="text-fg-dim text-sm md:text-base max-w-md leading-relaxed border-l border-accent pl-4 mb-10">
              {contact.subtitle}
            </p>

            <div className="space-y-3 font-mono text-xs text-fg-dim mb-10">
              <a
                href={`mailto:${encodeURIComponent(contact.email)}`}
                className="flex items-center gap-3 hover:text-accent transition-colors"
              >
                <Mail size={15} className="text-muted" />
                {contact.email}
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-muted" />
                {contact.location}
              </div>
              <div className="flex items-center gap-3">
                <Clock size={15} className="text-muted" />
                {contact.responseTime}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {contact.socials.map((soc) => (
              <a
                key={soc.id}
                href={safeHref(soc.url, "#")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 border border-border text-xs font-mono uppercase tracking-wider text-fg-dim hover:border-accent hover:text-accent transition-colors"
                aria-label={soc.label}
              >
                <SocialIcon platform={soc.platform} />
                {soc.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          onSubmit={handleSubmit}
          className="card-frame p-6 md:p-8 space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-border mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Start a conversation
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
              <ShieldCheck size={12} />
              Encrypted
            </span>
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

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="YOUR NAME"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-bg border border-border px-4 py-3 text-xs font-mono placeholder:text-muted focus:border-accent outline-none transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="YOUR EMAIL"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-bg border border-border px-4 py-3 text-xs font-mono placeholder:text-muted focus:border-accent outline-none transition-colors"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <select
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              aria-label="Service needed"
              className="w-full bg-bg border border-border px-4 py-3 text-xs font-mono text-fg focus:border-accent outline-none transition-colors"
            >
              <option value="Website / Web App">Website / Web App</option>
              <option value="Google & Meta Ads">Google & Meta Ads</option>
              <option value="SEO & Search Ranking">SEO & Search Ranking</option>
              <option value="Digital Marketing Funnel">Digital Marketing Funnel</option>
              <option value="Admin Panel / CMS">Admin Panel / CMS</option>
              <option value="AI & Automation">AI & Automation</option>
              <option value="Buy Ready Build">Buy Ready Build</option>
            </select>
            <select
              name="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              aria-label="Estimated budget"
              className="w-full bg-bg border border-border px-4 py-3 text-xs font-mono text-fg focus:border-accent outline-none transition-colors"
            >
              <option value="Flexible / Discuss">Budget: Discuss</option>
              <option value="Under ₹10,000">Under ₹10,000</option>
              <option value="₹10,000 – ₹30,000">₹10,000 – ₹30,000</option>
              <option value="₹30,000 – ₹75,000">₹30,000 – ₹75,000</option>
              <option value="₹75,000+ / Monthly Retainer">₹75,000+ / Retainer</option>
            </select>
          </div>

          <textarea
            name="message"
            placeholder="TELL ME ABOUT YOUR PROJECT, ADS OR SEO GOALS..."
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-bg border border-border px-4 py-3 text-xs font-mono placeholder:text-muted focus:border-accent outline-none transition-colors resize-none"
          />

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-accent-fg font-mono font-semibold text-xs uppercase tracking-[0.2em] hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            <Send size={14} />
            {status === "sending" ? "Sending…" : status === "sent" ? "Message Sent" : "Send Message"}
          </button>

          {feedback && (
            <p
              className={`font-mono text-xs ${
                status === "error" ? "text-fg-dim" : "text-accent"
              }`}
            >
              {feedback}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
