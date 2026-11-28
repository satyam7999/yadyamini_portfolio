"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight, Menu, X, Download, Linkedin, Mail } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { scrollToSection } from "./SmoothScrollProvider";
import { CONTACT_INFO } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "IMPACT", target: "impact" },
  { label: "EXPERIENCE", target: "experience" },
  { label: "SKILLS", target: "skills" },
  { label: "CONTACT", target: "contact" },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialProofRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<HTMLDivElement>(null);
  const statusBlockRef = useRef<HTMLDivElement>(null);
  const quoteCardRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);

  // Hero Entrance Timeline
  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 24, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.85 }
      )
        .fromTo(
          eyebrowRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          "-=0.5"
        )
        .fromTo(
          headlineRef.current,
          { clipPath: "inset(0 0 100% 0)", y: 40, opacity: 0 },
          { clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1, duration: 0.9 },
          "-=0.4"
        )
        .fromTo(
          [subcopyRef.current, ctaRef.current, socialProofRef.current],
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          "-=0.55"
        )
        .fromTo(
          portraitWrapRef.current,
          { scale: 1.06, opacity: 0, y: 28 },
          { scale: 1, opacity: 1, y: 0, duration: 1.0, ease: "power3.out" },
          "-=0.8"
        )
        .fromTo(
          navItemsRef.current?.children ? Array.from(navItemsRef.current.children) : [],
          { y: -14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.06 },
          "-=0.7"
        )
        .fromTo(
          statusBlockRef.current,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          "-=0.55"
        )
        .fromTo(
          quoteCardRef.current,
          { x: 30, y: 18, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.75 },
          "-=0.5"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Multi-depth GSAP mouse-move parallax (±8px opposite on portrait, ±4px on quote card & eyebrow)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const heroEl = heroRef.current;
    const portraitEl = portraitWrapRef.current;
    const quoteEl = quoteCardRef.current;
    const eyebrowEl = eyebrowRef.current;
    if (!heroEl || !portraitEl) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const rect = heroEl.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(portraitEl, {
        x: -relX * 16,
        y: -relY * 16,
        duration: 0.75,
        ease: "power2.out",
      });

      if (quoteEl) {
        gsap.to(quoteEl, {
          x: relX * 8,
          y: relY * 8,
          duration: 0.85,
          ease: "power2.out",
        });
      }

      if (eyebrowEl) {
        gsap.to(eyebrowEl, {
          x: relX * 8,
          y: relY * 8,
          duration: 0.85,
          ease: "power2.out",
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to([portraitEl, quoteEl, eyebrowEl].filter(Boolean), {
        x: 0,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
      });
    };

    heroEl.addEventListener("mousemove", handleMouseMove);
    heroEl.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      heroEl.removeEventListener("mousemove", handleMouseMove);
      heroEl.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Full-screen GSAP Drawer Animation
  useEffect(() => {
    if (!drawerRef.current) return;
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        drawerRef.current,
        { clipPath: "circle(0% at calc(100% - 48px) 48px)", opacity: 0 },
        {
          clipPath: "circle(150% at calc(100% - 48px) 48px)",
          opacity: 1,
          duration: 0.65,
          ease: "power4.inOut",
        }
      );
      gsap.fromTo(
        drawerRef.current.querySelectorAll(".drawer-stagger"),
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, delay: 0.2, ease: "power3.out" }
      );
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const handleNavClick = (target: string) => {
    setDrawerOpen(false);
    setTimeout(() => scrollToSection(target), 80);
  };

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-screen w-full bg-[#FAF7F2] p-4 sm:p-5 lg:p-6 flex items-stretch justify-center overflow-hidden"
      >
        {/* Subtle ambient warm glow behind main hero frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#F59E0B]/15 blur-3xl"
        />

        {/* Main Rounded-3xl Hero Container */}
        <div
          ref={cardRef}
          className="relative w-full max-w-[1440px] rounded-[28px] bg-white shadow-[0_28px_80px_-20px_rgba(20,17,15,0.18)] border border-[#E7E0D8]/80 overflow-hidden flex flex-col lg:flex-row min-h-[calc(100vh-32px)] lg:min-h-[calc(100vh-48px)]"
        >
          {/* LEFT PANEL (46% on desktop): Burnt Sienna to Amber Gradient */}
          <div
            className="relative w-full lg:w-[46%] flex flex-col justify-between p-7 sm:p-10 lg:py-12 lg:pl-10 lg:pr-[148px] xl:py-14 xl:pl-12 xl:pr-[176px] text-white overflow-hidden"
            style={{
              background:
                "linear-gradient(145deg, #8C2406 0%, #C2410C 38%, #E85D04 72%, #FAA307 100%)",
            }}
          >
            {/* Subtle Film-Grain Noise Texture Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
              }}
            />
            {/* Organic Light-Bloom SVG / CSS Orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[#FAA307]/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 -left-16 h-80 w-80 rounded-full bg-[#6B1A04]/45 blur-3xl"
            />
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-15 mix-blend-overlay"
              viewBox="0 0 600 800"
              fill="none"
            >
              <circle cx="480" cy="140" r="220" stroke="white" strokeWidth="1" />
              <circle cx="120" cy="640" r="260" stroke="white" strokeWidth="0.75" />
            </svg>

            {/* Top-Left Brand Mark */}
            <div className="relative z-20 flex items-center justify-between">
              <a
                href="#top"
                className="group inline-flex items-baseline gap-2.5 focus:outline-none"
              >
                <span className="font-serif-editorial italic text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                  Yadyamini
                </span>
                <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.22em] text-white/75 font-medium">
                  · Saxena
                </span>
              </a>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden h-10 w-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#14110F] transition-colors cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>

            {/* Center-Left Massive Display Headline & Subcopy */}
            <div className="relative z-20 my-10 lg:my-auto">
              <p
                ref={eyebrowRef}
                className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-200/90 mb-3.5"
              >
                SENIOR PROJECT COORDINATOR · AI OPS
              </p>

              <h1
                ref={headlineRef}
                className="font-display text-[clamp(3.2rem,4.6vw,5.25rem)] leading-[0.88] tracking-[-0.02em] uppercase text-white drop-shadow-[0_8px_24px_rgba(107,26,4,0.35)]"
              >
                ORCHESTRATE
              </h1>

              <p
                ref={subcopyRef}
                className="mt-5 max-w-sm text-base sm:text-[17px] text-white/92 font-medium leading-relaxed"
              >
                Scaling AI operations with precision.
                <br className="hidden sm:block" /> Delivering 100+ projects on time.
              </p>

              <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  onClick={() => scrollToSection("operations")}
                  className="group rounded-full bg-white text-[#14110F] px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] shadow-[0_14px_32px_-8px_rgba(20,17,15,0.45)] hover:bg-[#FAF7F2] transition-colors gap-2"
                >
                  <span>VIEW IMPACT</span>
                  <ArrowUpRight className="w-4 h-4 text-[#EA580C] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>
            </div>

            {/* Bottom-Left Social Proof Cluster */}
            <div
              ref={socialProofRef}
              className="relative z-20 flex flex-wrap items-center gap-4 pt-6 border-t border-white/20"
            >
              <div className="flex items-center -space-x-2.5">
                <div className="h-10 w-10 rounded-full bg-[#14110F] text-white border-2 border-[#E85D04] flex items-center justify-center text-[10px] font-bold tracking-tight shadow-md">
                  Uber
                </div>
                <div className="h-10 w-10 rounded-full bg-white text-[#14110F] border-2 border-[#E85D04] flex items-center justify-center text-[9px] font-extrabold tracking-tight shadow-md">
                  Infosys
                </div>
                <div className="h-10 w-10 rounded-full bg-[#FAF7F2] text-[#9A2A08] border-2 border-[#E85D04] flex items-center justify-center text-[11px] font-extrabold shadow-md">
                  2K+
                </div>
              </div>
              <p className="text-xs sm:text-[13px] text-white/90 font-medium max-w-[230px] leading-snug">
                Trusted by enterprise AI teams &amp; 2,000+ annotation specialists.
              </p>
            </div>

            {/* Mobile-Only Portrait Anchor inside Orange Header */}
            <div className="relative lg:hidden mt-8 mb-1 flex justify-center">
              <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-t-full rounded-b-[28px] p-[4px] overflow-hidden shadow-[0_24px_60px_-12px_rgba(234,88,12,0.35)]">
                <div
                  aria-hidden="true"
                  className="animate-arch-shimmer pointer-events-none absolute -inset-[65%]"
                  style={{
                    background:
                      "conic-gradient(from 180deg at 50% 50%, #FEF3C7 0deg, #F59E0B 75deg, #EA580C 165deg, #9A2A08 240deg, #27221E 300deg, #FEF3C7 360deg)",
                  }}
                />
                <div className="relative z-10 h-full w-full rounded-t-full rounded-b-[24px] overflow-hidden bg-[#14110F] ring-1 ring-inset ring-white/30">
                  <Image
                    src="/images/hero-portrait.jpg.jpeg"
                    alt="Yadyamini Saxena — Senior Project Coordinator"
                    fill
                    priority
                    sizes="(max-width: 1024px) 288px, 320px"
                    className="object-cover object-[55%_28%] scale-[1.22] contrast-[1.06] saturate-[1.08] brightness-[1.02]"
                  />
                  {/* Studio Left-Edge Ember Rim-Light */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-orange-500/25 via-transparent to-transparent"
                  />
                  {/* Soft Bottom Vignette Fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1005]/55 via-transparent to-transparent"
                  />
                  {/* Floating Glassmorphic Badge */}
                  <div className="absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-2 rounded-full bg-[#14110F]/75 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                    <span>100+ AI Projects Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER-OVERLAPPING PORTRAIT (Desktop Seam Focal Point) */}
          <div
            ref={portraitWrapRef}
            className="hidden lg:flex items-end justify-center pointer-events-none absolute bottom-7 left-[46%] -translate-x-1/2 z-20 w-[260px] xl:w-[310px] h-[68%] xl:h-[74%] max-h-[540px]"
          >
            {/* Warm ambient glow behind arch */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-t-full rounded-b-[34px] bg-gradient-to-tr from-[#EA580C]/40 via-[#F59E0B]/25 to-transparent blur-2xl"
            />
            {/* Continuous Rotating Conic-Gradient Arch Border */}
            <div className="relative w-full h-full rounded-t-full rounded-b-[28px] p-[4px] overflow-hidden shadow-[0_24px_60px_-12px_rgba(234,88,12,0.35)]">
              <div
                aria-hidden="true"
                className="animate-arch-shimmer pointer-events-none absolute -inset-[65%]"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 50%, #FEF3C7 0deg, #F59E0B 75deg, #EA580C 165deg, #9A2A08 240deg, #27221E 300deg, #FEF3C7 360deg)",
                }}
              />
              <div className="relative z-10 h-full w-full rounded-t-full rounded-b-[24px] overflow-hidden bg-[#14110F] ring-1 ring-inset ring-white/30">
                <Image
                  src="/images/hero-portrait.jpg.jpeg"
                  alt="Yadyamini Saxena — Senior Project Coordinator"
                  fill
                  priority
                  sizes="(min-width: 1280px) 310px, 260px"
                  className="object-cover object-[55%_28%] scale-[1.22] contrast-[1.06] saturate-[1.08] brightness-[1.02]"
                />
                {/* Warm Left-Edge Amber Rim-Light */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-orange-500/25 via-transparent to-transparent"
                />
                {/* Soft Bottom Vignette Fade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1005]/55 via-transparent to-transparent"
                />
                {/* Floating Glassmorphic Executive Badge */}
                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#14110F]/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-[#EA580C] shadow-[0_0_8px_#EA580C]" />
                  <span>100+ AI Projects Delivered</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL (54% on desktop): Pure White Editorial Space */}
          <div className="relative w-full lg:w-[54%] bg-white flex flex-col justify-between p-7 sm:p-10 lg:py-12 lg:pr-12 lg:pl-[152px] xl:py-14 xl:pr-14 xl:pl-[184px]">
            {/* Top-Right Navbar */}
            <header className="hidden lg:flex items-center justify-end gap-6 xl:gap-8 z-30">
              <nav ref={navItemsRef} aria-label="Primary" className="flex items-center gap-6 xl:gap-8">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.target}
                    type="button"
                    onClick={() => scrollToSection(link.target)}
                    className="relative text-xs font-bold uppercase tracking-[0.16em] text-[#27221E] hover:text-[#EA580C] transition-colors cursor-pointer group py-1"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#EA580C] transition-all duration-300 group-hover:w-full" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation drawer"
                  className="h-11 w-11 rounded-full border border-[#E7E0D8] bg-[#FAF7F2] text-[#14110F] flex items-center justify-center hover:bg-[#14110F] hover:text-white hover:border-[#14110F] transition-all duration-300 cursor-pointer shadow-sm"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </nav>
            </header>

            {/* Mid-Right Status Block */}
            <div
              ref={statusBlockRef}
              className="relative z-30 my-6 lg:my-auto"
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ember-pulse absolute inline-flex h-full w-full rounded-full bg-[#EA580C]" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#EA580C]" />
                </span>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6B625B]">
                  OPEN FOR
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl xl:text-[2.65rem] font-extrabold text-[#14110F] leading-[1.08] tracking-tight max-w-md">
                AI Operations &amp;{" "}
                <span className="font-serif-editorial italic font-semibold text-[#9A2A08]">
                  Project Leadership
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-[#6B625B] max-w-sm leading-relaxed">
                Workforce &amp; Vendor Strategist bridging enterprise AI quality with
                disciplined SLA, RCA, and commercial execution.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#E7E0D8] bg-[#FAF7F2] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#14110F] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors gap-2"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </MagneticButton>
                <MagneticButton
                  onClick={() => scrollToSection("contact")}
                  className="rounded-full border border-[#14110F] bg-[#14110F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#EA580C] hover:border-[#EA580C] transition-colors gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Connect</span>
                </MagneticButton>
              </div>
            </div>

            {/* Bottom-Right Floating Alabaster Quote Card */}
            <div
              ref={quoteCardRef}
              className="relative z-30 rounded-2xl bg-[#FAF7F2] border border-[#EFE8DF] p-6 sm:p-7 xl:p-8 shadow-[0_12px_40px_rgba(20,17,15,0.06)]"
            >
              <span
                aria-hidden="true"
                className="font-serif-editorial text-5xl leading-none text-[#EA580C] block -mb-3 select-none"
              >
                &ldquo;
              </span>
              <p className="text-sm sm:text-[15px] text-[#27221E] font-medium leading-relaxed">
                Led end-to-end delivery of 100+ AI &amp; data annotation projects across
                1,500+ resources with strict SLA &amp; RCA precision.
              </p>

              <div className="mt-5 pt-4 border-t border-[#E7E0D8] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[#EA580C]/50 shrink-0 shadow-sm">
                    <Image
                      src="/images/office-portrait.jpg.jpeg"
                      alt="Yadyamini Saxena"
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-[#14110F] tracking-wide">
                      E Solutions · Uber &amp; Infosys Clients
                    </p>
                    <p className="text-[11px] text-[#6B625B] font-medium">
                      Indore, India · Jul 2025 – 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen GSAP Slide-Out Navigation Drawer */}
      {drawerOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#14110F] text-white flex flex-col justify-between p-6 sm:p-12 lg:p-16"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif-editorial italic text-2xl sm:text-3xl text-white">
              Yadyamini Saxena
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="h-12 w-12 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center hover:bg-[#EA580C] hover:border-[#EA580C] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-4 sm:gap-5">
            {[
              { label: "Impact & KPIs", target: "impact", num: "01" },
              { label: "Operations Showcase", target: "operations", num: "02" },
              { label: "Career Trajectory", target: "experience", num: "03" },
              { label: "Skills & Certifications", target: "skills", num: "04" },
              { label: "About & Education", target: "about", num: "05" },
              { label: "Contact", target: "contact", num: "06" },
            ].map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="drawer-stagger group flex items-baseline gap-5 text-left cursor-pointer"
              >
                <span className="text-xs font-mono text-[#F59E0B] tracking-widest">
                  {item.num}
                </span>
                <span className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-white group-hover:text-[#EA580C] transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="drawer-stagger flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15 text-xs text-white/70">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-[#F59E0B] transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F59E0B] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
            <a
              href={CONTACT_INFO.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] text-white px-5 py-2.5 font-bold uppercase tracking-wider hover:bg-[#F59E0B] hover:text-[#14110F] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
