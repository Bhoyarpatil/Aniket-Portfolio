"use client";

import { motion, useInView } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { useRef, useState } from "react";
import { resumeData } from "@/data/resume";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function ContactSection() {
  const { contact, social, profile } = resumeData;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showDirectFallback, setShowDirectFallback] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setShowDirectFallback(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error || "Unable to send message right now."
        );
        setShowDirectFallback(true);
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage("Network error while sending message.");
      setShowDirectFallback(true);
    }
  };

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    form.message ? `Hi Aniket,\n\n${form.message}\n\nBest,\n${form.name}` : ""
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionEyebrow
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          className="mb-12"
        />

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Availability + Resume Card */}
            <div className="bg-white rounded-card border border-ink/10 border-l-4 border-l-emerald-500 p-6 sm:p-7 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-xs sm:text-sm font-semibold text-ink">
                  {contact.availabilityTitle}
                </span>
              </div>

              <p className="text-sm sm:text-base text-stone leading-relaxed">
                {contact.availabilityDescription}
              </p>

              <div className="pt-1">
                <ResumeButton />
              </div>
            </div>

            {/* Find Me Online Card */}
            <div className="bg-white rounded-card border border-ink/10 p-6 sm:p-7 shadow-sm space-y-4">
              <h3 className="font-ui font-bold text-lg text-ink">
                Find Me Online
              </h3>

              <div className="space-y-3">
                <a
                  href={social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-cream/70 hover:bg-peach/60 border border-ink/10 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-ink border border-ink/10">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-ui font-semibold text-sm text-ink">
                        {social.github.label}
                      </p>
                      <p className="font-mono text-xs text-stone">
                        {social.github.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-terracotta transition-colors" />
                </a>

                <a
                  href={social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-cream/70 hover:bg-peach/60 border border-ink/10 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-ink border border-ink/10">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-ui font-semibold text-sm text-ink">
                        {social.linkedin.label}
                      </p>
                      <p className="font-mono text-xs text-stone">
                        {social.linkedin.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone group-hover:text-terracotta transition-colors" />
                </a>

                <div className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-cream/70 hover:bg-peach/60 border border-ink/10 transition-colors group">
                  <a
                    href={social.email.url}
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-ink border border-ink/10 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-ui font-semibold text-sm text-ink">
                        {social.email.label}
                      </p>
                      <p className="font-mono text-xs text-stone truncate">
                        {social.email.handle}
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <CopyEmailButton />
                    <a
                      href={social.email.url}
                      aria-label="Open email client"
                      className="p-1 text-stone group-hover:text-terracotta transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="lg:col-span-7 bg-white rounded-card border border-ink/10 p-6 sm:p-8 shadow-card"
          >
            <h3 className="font-ui font-bold text-xl sm:text-2xl text-ink mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-[0.12em] text-stone mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:outline-none focus:border-terracotta focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-[0.12em] text-stone mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:outline-none focus:border-terracotta focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-[0.12em] text-stone mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="What is this regarding?"
                  className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:outline-none focus:border-terracotta focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-[0.12em] text-stone mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink placeholder:text-stone/60 focus:outline-none focus:border-terracotta focus:bg-white transition-colors resize-y"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Message sent successfully. Thank you for reaching out!</span>
                </div>
              )}

              {status === "error" && (
                <div className="rounded-xl bg-peach/70 border border-terracotta/30 px-4 py-3 text-sm text-ink space-y-2">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                  {showDirectFallback && (
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email me directly ({profile.email})</span>
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-terracotta hover:bg-ink disabled:opacity-60 text-white px-6 py-3.5 text-sm font-ui font-semibold transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
