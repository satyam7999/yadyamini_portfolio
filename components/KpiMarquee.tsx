"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MARQUEE_DOMAINS, KPI_METRICS } from "@/data/portfolio";

export function KpiMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Staggered card entrance
      gsap.fromTo(
        ".kpi-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      // Animated KPI counters
      KPI_METRICS.forEach((metric, index) => {
        const el = numberRefs.current[index];
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: metric.value,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val).toLocaleString()}${metric.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative w-full bg-[#14110F] text-white overflow-hidden"
    >
      {/* Kinetic Marquee Ticker */}
      <div className="border-y border-white/10 bg-[#1B1714] py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_DOMAINS, ...MARQUEE_DOMAINS].map((domain, idx) => (
            <div key={`${domain}-${idx}`} className="flex items-center gap-8">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#FAF7F2]/90">
                {domain}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#EA580C] shadow-[0_0_10px_#EA580C]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4-Column KPI Grid */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F59E0B] mb-2">
              MEASURED EXECUTION
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              SCALE BY THE NUMBERS
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/65 max-w-md leading-relaxed">
            Operational discipline engineered for enterprise AI pipelines—where
            throughput, workforce alignment, and SLA compliance converge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {KPI_METRICS.map((kpi, index) => (
            <div
              key={kpi.label}
              className="kpi-card group relative rounded-2xl bg-[#27221E]/70 border border-white/10 p-7 sm:p-8 hover:border-[#EA580C]/60 transition-all duration-300 overflow-hidden"
            >
              {/* Subtle warm hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#EA580C]/10 blur-2xl group-hover:bg-[#EA580C]/25 transition-colors duration-500"
              />

              <span
                ref={(el) => {
                  numberRefs.current[index] = el;
                }}
                className="font-display block text-5xl sm:text-6xl xl:text-[4.25rem] leading-none bg-gradient-to-r from-[#EA580C] via-[#F59E0B] to-[#FBBF24] bg-clip-text text-transparent"
              >
                0{kpi.suffix}
              </span>

              <h3 className="mt-4 text-base sm:text-lg font-bold text-white leading-snug">
                {kpi.label}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/60 leading-relaxed">
                {kpi.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
