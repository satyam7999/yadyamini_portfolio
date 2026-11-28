"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Download,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { CONTACT_INFO } from "@/data/portfolio";

export function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback if clipboard permission denied
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full text-white overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, #9A2A08 0%, #C2410C 20%, #27221E 54%, #14110F 100%)",
      }}
    >
      {/* Ambient Light Bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#F59E0B]/20 blur-3xl"
      />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-20 sm:pt-24 lg:pt-28 pb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Giant Editorial CTA + Contact Pills */}
          <div className="lg:col-span-7 footer-reveal">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#F59E0B] mb-4">
              EXECUTIVE AVAILABILITY · BENGALURU &amp; GLOBAL REMOTE
            </p>
            <h2 className="font-display text-5xl sm:text-7xl xl:text-[5.75rem] uppercase tracking-tight leading-[0.88] text-white">
              LET&apos;S BUILD &amp; DELIVER.
            </h2>

            <p className="mt-6 text-sm sm:text-base text-white/80 max-w-xl leading-relaxed">
              Looking for an operations leader to scale AI &amp; data annotation
              programs, tighten SLA/RCA governance, or orchestrate vendor ecosystems?
              Let&apos;s connect.
            </p>

            {/* Interactive Copy-to-Clipboard Pills & Action Links */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl">
              {/* Email Pill */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3.5 hover:border-[#F59E0B]/60 transition-colors">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 min-w-0"
                >
                  <span className="h-9 w-9 rounded-xl bg-[#EA580C] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-white" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-white/60 font-bold">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white truncate">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email, "email")}
                  aria-label="Copy email address"
                  className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white hover:text-[#14110F] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === "email" ? (
                    <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Phone Pill */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3.5 hover:border-[#F59E0B]/60 transition-colors">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 min-w-0"
                >
                  <span className="h-9 w-9 rounded-xl bg-[#EA580C] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-white" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-white/60 font-bold">
                      Phone
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white truncate">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.phone, "phone")}
                  aria-label="Copy phone number"
                  className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white hover:text-[#14110F] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3.5 hover:border-[#F59E0B]/60 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-[#F59E0B]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-white/60 font-bold">
                      LinkedIn
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white truncate">
                      /in/yadyamini-saxena
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/70 group-hover:text-[#F59E0B] transition-colors shrink-0" />
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3.5">
                <span className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F59E0B]" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/60 font-bold">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Primary Magnetic CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={CONTACT_INFO.resumePath}
                download="Yadyamini-Saxena-Resume.pdf"
                className="rounded-full bg-white text-[#14110F] px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] shadow-lg hover:bg-[#FAF7F2] transition-colors gap-2"
              >
                <Download className="w-4 h-4 text-[#EA580C]" />
                <span>Download Resume</span>
              </MagneticButton>

              <MagneticButton
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 bg-white/10 text-white px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] hover:bg-[#EA580C] hover:border-[#EA580C] transition-colors gap-2"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Right: Interactive "Send a Message" Form */}
          <div className="lg:col-span-5 footer-reveal">
            <div className="rounded-[24px] bg-[#14110F]/85 backdrop-blur-xl border border-white/15 p-7 sm:p-8 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.6)]">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Send a Message
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-white/65">
                Direct executive inquiry — responds within 24 hours.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl bg-[#27221E] border border-[#EA580C]/60 p-6 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#F59E0B] mx-auto mb-3" />
                  <h4 className="text-lg font-extrabold text-white">
                    Message Received
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                    Thank you, {name}. Yadyamini will follow up at{" "}
                    <span className="text-[#F59E0B] font-semibold">{email}</span>{" "}
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-5 rounded-full bg-white/10 hover:bg-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Priya Sharma"
                      className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#EA580C] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#EA580C] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/70 mb-1.5"
                    >
                      Project or Role Scope
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your AI operations, workforce strategy, or leadership opportunity..."
                      className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#EA580C] transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-[#F59E0B]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B] text-white py-3.5 px-6 text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] flex items-center justify-center gap-2 hover:brightness-110 transition-all cursor-pointer shadow-[0_12px_28px_-8px_rgba(234,88,12,0.7)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {new Date().getFullYear()} Yadyamini Saxena. Senior Project
            Coordinator &mdash; AI &amp; Data Annotation Operations.
          </p>
          <p className="font-serif-editorial italic text-sm text-white/75">
            Precision in every deliverable.
          </p>
        </div>
      </div>
    </footer>
  );
}
