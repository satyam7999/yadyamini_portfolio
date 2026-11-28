"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  Shield,
  Languages,
  Palette,
  Music,
  BookOpen,
} from "lucide-react";
import { EDUCATION } from "@/data/portfolio";

const CREATIVE_INTERESTS = [
  { label: "Painting", icon: Palette },
  { label: "Singing", icon: Music },
  { label: "Reading Books", icon: BookOpen },
];

export function AboutEducation() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#FAF7F2] py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-14 border-t border-[#E7E0D8]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Circular Mural Portrait + Narrative */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left about-reveal">
            <div
              ref={portraitRef}
              data-cursor="view"
              className="group relative h-64 w-64 sm:h-72 sm:w-72 rounded-full p-2 bg-gradient-to-br from-[#9A2A08] via-[#EA580C] to-[#F59E0B] shadow-[0_24px_60px_-16px_rgba(154,42,8,0.35)] ring-0 hover:ring-8 hover:ring-[#EA580C]/25 transition-all duration-500"
            >
              <div className="relative h-full w-full rounded-full overflow-hidden bg-white border-4 border-[#FAF7F2]">
                <Image
                  src="/images/creative-portrait.jpg.jpeg"
                  alt="Yadyamini Saxena — Creative & Executive Portrait"
                  fill
                  sizes="288px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.24em] text-[#EA580C]">
              THE HUMAN EDGE
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#14110F] leading-[0.95]">
              ANALYTICAL RIGOR,{" "}
              <span className="font-serif-editorial italic font-semibold lowercase text-[#9A2A08] tracking-normal">
                creative
              </span>{" "}
              SPIRIT
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#6B625B] leading-relaxed max-w-md">
              My MBA discipline in operations, vendor governance, and SLA metrics pairs
              naturally with a Humanities foundation and an artistic mind—enabling me
              to lead 2,000+ specialists with both structured clarity and genuine human
              empathy.
            </p>
          </div>

          {/* Right: Education Cards + Leadership & Creative Badges */}
          <div className="lg:col-span-7 space-y-6">
            {/* Education Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 about-reveal">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl bg-white border border-[#E7E0D8] p-6 sm:p-7 shadow-[0_14px_36px_-18px_rgba(20,17,15,0.08)] hover:border-[#EA580C]/60 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="h-10 w-10 rounded-xl bg-[#FAF7F2] border border-[#E7E0D8] flex items-center justify-center text-[#EA580C]">
                      <GraduationCap className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold text-[#9A2A08] bg-[#EA580C]/10 px-3 py-1 rounded-full">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#14110F] leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#27221E]">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-xs text-[#6B625B] leading-relaxed">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>

            {/* Leadership, Languages & Creative Interests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 about-reveal">
              <div className="rounded-2xl bg-white border border-[#E7E0D8] p-6">
                <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A2A08] mb-4">
                  <Shield className="w-4 h-4 text-[#EA580C]" />
                  <span>Volunteering &amp; Leadership</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {["NCC Cadet", "Event Management"].map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-[#FAF7F2] border border-[#E7E0D8] px-4 py-2 text-xs font-bold text-[#14110F]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#E7E0D8] p-6">
                <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A2A08] mb-4">
                  <Languages className="w-4 h-4 text-[#EA580C]" />
                  <span>Languages</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {["English", "Hindi"].map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full bg-[#FAF7F2] border border-[#E7E0D8] px-4 py-2 text-xs font-bold text-[#14110F]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Creative Interests with Artistic Hover Micro-Interactions */}
            <div className="about-reveal rounded-2xl bg-white border border-[#E7E0D8] p-6 sm:p-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A2A08] mb-4">
                Creative Interests
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CREATIVE_INTERESTS.map((interest) => {
                  const Icon = interest.icon;
                  return (
                    <div
                      key={interest.label}
                      className="group flex items-center gap-3 rounded-xl bg-[#FAF7F2] border border-[#E7E0D8] px-4 py-3.5 hover:bg-[#14110F] hover:text-white hover:border-[#14110F] transition-all duration-300"
                    >
                      <span className="h-9 w-9 rounded-lg bg-white border border-[#E7E0D8] flex items-center justify-center text-[#EA580C] group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-bold">{interest.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
