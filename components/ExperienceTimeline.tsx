"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Briefcase, MapPin, Calendar } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";

export function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_ITEMS[0].id);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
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
          { y: 24 },
          {
            y: -24,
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
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-white py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-14 border-t border-[#E7E0D8]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Column: Header + Corporate Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-16">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#EA580C] mb-3">
              PROVEN TRACK RECORD
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#14110F] leading-[0.95]">
              CAREER TRAJECTORY
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#6B625B] max-w-md leading-relaxed">
              From full-cycle talent acquisition to leading 100+ enterprise AI &amp; data
              annotation programs—every role sharpened my operational precision.
            </p>

            {/* Office Portrait with Terracotta Accent Border & Parallax */}
            <div ref={portraitRef} data-cursor="view" className="mt-8 relative max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl border-2 border-[#EA580C]/35 translate-x-2.5 translate-y-2.5 pointer-events-none"
              />
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#E7E0D8] shadow-[0_24px_60px_-20px_rgba(20,17,15,0.2)]">
                <Image
                  src="/images/office-portrait.jpg.jpeg"
                  alt="Yadyamini Saxena — Corporate Leadership Portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14110F]/90 via-[#14110F]/50 to-transparent p-6 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                    CURRENT MANDATE
                  </p>
                  <p className="mt-1 text-base font-bold">
                    Senior Project Coordinator · NTT DATA
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Expandable Experience Cards */}
          <div className="lg:col-span-7 space-y-5">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isOpen = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`exp-card rounded-[22px] border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-[#FAF7F2] border-[#EA580C] shadow-[0_20px_48px_-18px_rgba(234,88,12,0.16)]"
                      : "bg-white border-[#E7E0D8] hover:border-[#EA580C]/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-6 sm:p-8 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        {item.badge && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C]/12 text-[#9A2A08] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider">
                            <Briefcase className="w-3 h-3" />
                            {item.badge}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B625B]">
                          <Calendar className="w-3.5 h-3.5 text-[#EA580C]" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#14110F] tracking-tight">
                        {item.role}{" "}
                        <span className="text-[#EA580C]">| {item.company}</span>
                      </h3>

                      {item.meta && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#6B625B]">
                          <MapPin className="w-3.5 h-3.5 text-[#9A2A08]" />
                          {item.meta}
                        </p>
                      )}
                    </div>

                    <span
                      className={`h-10 w-10 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#EA580C] border-[#EA580C] text-white"
                          : "bg-[#FAF7F2] border-[#E7E0D8] text-[#14110F]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Smooth Height/Opacity Expandable Content */}
                  <div
                    className={`grid transition-all duration-400 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 sm:px-8 pb-7 pt-1 border-t border-[#E7E0D8]/80">
                        <p className="mt-4 text-sm sm:text-[15px] text-[#27221E] font-medium leading-relaxed">
                          {item.summary}
                        </p>

                        {item.bullets.length > 0 && (
                          <ul className="mt-4 space-y-2.5">
                            {item.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-3 text-xs sm:text-sm text-[#6B625B] leading-relaxed"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.tags.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-white border border-[#E7E0D8] px-3 py-1 text-[11px] font-bold text-[#27221E]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
