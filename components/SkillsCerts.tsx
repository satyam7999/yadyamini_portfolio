"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Sparkles } from "lucide-react";
import {
  SKILLS_LIST,
  CERTIFICATIONS,
  type SkillCategory,
} from "@/data/portfolio";

const CATEGORIES: SkillCategory[] = [
  "All",
  "Operations & Strategy",
  "Analytics & Tools",
  "People & Leadership",
];

export function SkillsCerts() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS_LIST
      : SKILLS_LIST.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cert-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".certs-grid",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full bg-[#14110F] text-white py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* Subtle Ambient Ember Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#EA580C]/10 blur-3xl"
      />

      <div className="mx-auto max-w-[1440px] relative z-10">
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#F59E0B] mb-3">
              CAPABILITIES &amp; CREDENTIALS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[0.95]">
              SKILLS &amp; CERTIFICATIONS
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-[#EA580C] text-white shadow-[0_8px_24px_-6px_rgba(234,88,12,0.65)]"
                      : "bg-[#27221E] text-white/75 border border-white/10 hover:border-[#F59E0B]/50 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Matrix */}
        <div className="flex flex-wrap gap-3 mb-16">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#27221E]/85 border border-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF7F2] hover:border-[#EA580C] hover:bg-[#27221E] transition-all duration-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] group-hover:scale-125 transition-transform" />
              <span>{skill.name}</span>
              <span className="text-[10px] uppercase tracking-wider text-white/40 hidden sm:inline">
                · {skill.category.split(" ")[0]}
              </span>
            </div>
          ))}
        </div>

        {/* Certifications Showcase (6 Glassmorphic Dark Cards) */}
        <div>
          <div className="flex items-center gap-2.5 mb-7">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            <h3 className="text-xs font-extrabold uppercase tracking-[0.24em] text-white/80">
              EXECUTIVE CERTIFICATIONS
            </h3>
          </div>

          <div className="certs-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="cert-card group relative rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-6 sm:p-7 hover:border-[#EA580C]/70 hover:bg-white/[0.07] transition-all duration-300 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full bg-[#EA580C]/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="h-10 w-10 rounded-xl bg-[#EA580C]/15 border border-[#EA580C]/30 flex items-center justify-center text-[#F59E0B]">
                    <Award className="w-5 h-5" />
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/80">
                    {cert.domain}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-[#F59E0B] transition-colors">
                  {cert.title}
                </h4>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-bold text-white/75">{cert.issuer}</span>
                  <span className="text-[#F59E0B] font-mono">{cert.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
