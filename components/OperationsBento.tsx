"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Layers,
  Activity,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { OPERATIONS_PILLARS } from "@/data/portfolio";

function PillarVisual({
  variant,
  isActive,
}: {
  variant: "delivery" | "dashboard" | "sla" | "vendor";
  isActive: boolean;
}) {
  if (variant === "delivery") {
    return (
      <div className="mt-6 rounded-xl bg-[#FAF7F2] border border-[#E7E0D8] p-4">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6B625B] mb-3">
          <span>Workflow Pipeline</span>
          <span className="inline-flex items-center gap-1.5 text-[#EA580C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] animate-pulse" />
            Live Orchestration
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Onboarding", "QC Alignment", "Client Delivery"].map((node, i) => (
            <div
              key={node}
              className={`rounded-lg px-2.5 py-2 text-center border transition-all duration-300 ${
                isActive && i === 1
                  ? "bg-[#EA580C] text-white border-[#EA580C]"
                  : "bg-white text-[#14110F] border-[#E7E0D8]"
              }`}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wide">
                0{i + 1}
              </p>
              <p className="text-[11px] font-semibold truncate mt-0.5">{node}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "dashboard") {
    return (
      <div className="mt-6 rounded-xl bg-[#FAF7F2] border border-[#E7E0D8] p-4">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6B625B] mb-3">
          <span>Timesheet Utilization</span>
          <span className="text-[#14110F] font-extrabold">98.4% Validated</span>
        </div>
        <div className="flex items-end gap-1.5 h-12">
          {[58, 72, 65, 84, 78, 92, 96, 88, 95, 100].map((h, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#9A2A08] to-[#F59E0B] transition-all duration-500"
              style={{
                height: `${isActive ? h : Math.max(32, h - 14)}%`,
                opacity: idx > 6 ? 1 : 0.72,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "sla") {
    return (
      <div className="mt-6 rounded-xl bg-[#FAF7F2] border border-[#E7E0D8] p-4">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6B625B] mb-2">
          <span>SLA Compliance Meter</span>
          <span className="text-[#EA580C] font-extrabold">100% Target</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#E7E0D8] overflow-hidden">
          <div
            className="sla-progress-fill h-full rounded-full bg-gradient-to-r from-[#9A2A08] via-[#EA580C] to-[#F59E0B]"
            style={{ width: "99%" }}
          />
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#6B625B] font-medium">
          <span>RCA Bottleneck Scan</span>
          <span className="text-[#14110F] font-bold">0 Unresolved Breaches</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl bg-[#FAF7F2] border border-[#E7E0D8] p-4">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6B625B] mb-2.5">
        <span>Governance Matrix</span>
        <span className="text-[#9A2A08] font-extrabold">Primary SPOC</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["SOW Scoping", "RFP Prep", "NDA Sync", "Budget Control", "Vendor Resolution"].map(
          (chip) => (
            <span
              key={chip}
              className="rounded-md bg-white border border-[#E7E0D8] px-2.5 py-1 text-[11px] font-semibold text-[#27221E]"
            >
              {chip}
            </span>
          )
        )}
      </div>
    </div>
  );
}

const ICONS = {
  delivery: Layers,
  dashboard: Activity,
  sla: ShieldCheck,
  vendor: Briefcase,
};

export function OperationsBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(OPERATIONS_PILLARS[0].id);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bento-card",
        { y: 40, opacity: 0 },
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

      gsap.fromTo(
        ".sla-progress-fill",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="operations"
      ref={sectionRef}
      className="relative w-full bg-[#FAF7F2] py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#EA580C] mb-3">
              SIGNATURE OPERATIONS SHOWCASE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#14110F] leading-[0.95]">
              HOW I SCALE{" "}
              <span className="font-serif-editorial italic font-semibold lowercase text-[#9A2A08] tracking-normal">
                ai
              </span>{" "}
              DELIVERY
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6B625B] max-w-lg leading-relaxed">
            Built for high-velocity enterprise engagements—powering{" "}
            <strong className="text-[#14110F]">Uber</strong> and{" "}
            <strong className="text-[#14110F]">Infosys</strong> AI programs at{" "}
            <strong className="text-[#14110F]">E Solutions</strong> through structured
            workforce orchestration, live telemetry, and commercial rigor.
          </p>
        </div>

        {/* 2x2 Interactive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {OPERATIONS_PILLARS.map((pillar, index) => {
            const Icon = ICONS[pillar.variant];
            const isActive = activeId === pillar.id;
            const colSpan =
              index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <article
                key={pillar.id}
                data-cursor="explore"
                onMouseEnter={() => setActiveId(pillar.id)}
                onClick={() => setActiveId(pillar.id)}
                className={`bento-card ${colSpan} group relative rounded-[24px] bg-white p-7 sm:p-9 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "border-[#EA580C] shadow-[0_24px_56px_-18px_rgba(234,88,12,0.18)]"
                    : "border-[#E7E0D8] shadow-[0_12px_36px_-18px_rgba(20,17,15,0.08)] hover:border-[#EA580C]/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="h-11 w-11 rounded-2xl bg-[#FAF7F2] border border-[#E7E0D8] flex items-center justify-center text-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white group-hover:border-[#EA580C] transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9A2A08]">
                        {pillar.tag}
                      </span>
                    </div>
                    <span className="font-display text-3xl text-[#E7E0D8] group-hover:text-[#EA580C]/40 transition-colors">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-[1.65rem] font-extrabold text-[#14110F] leading-snug tracking-tight">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#6B625B] leading-relaxed">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#27221E]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <PillarVisual variant={pillar.variant} isActive={isActive} />

                  <div className="mt-5 pt-4 border-t border-[#E7E0D8] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#6B625B]">
                      {pillar.metricLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-[#14110F]">
                      {pillar.metricValue}
                      <ArrowRight className="w-3.5 h-3.5 text-[#EA580C]" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
