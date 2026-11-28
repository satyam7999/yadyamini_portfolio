"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type CursorMode = "default" | "interactive" | "view";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const modeRef = useRef<CursorMode>("default");
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const ctx = gsap.context(() => {
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

      const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

      const applyMode = (nextMode: CursorMode, text = "VIEW") => {
        if (modeRef.current === nextMode && nextMode !== "view") return;
        modeRef.current = nextMode;

        if (nextMode === "view") {
          label.textContent = text;
          gsap.to(ring, {
            width: 82,
            height: 32,
            scale: 1,
            backgroundColor: "rgba(20, 17, 15, 0.85)",
            borderColor: "rgba(234, 88, 12, 0.65)",
            duration: 0.3,
            ease: "power3.out",
          });
          gsap.to(label, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
          gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2, ease: "power2.out" });
          return;
        }

        gsap.to(label, { opacity: 0, scale: 0.85, duration: 0.15, ease: "power2.out" });

        if (nextMode === "interactive") {
          gsap.to(ring, {
            width: 36,
            height: 36,
            scale: 1.7,
            backgroundColor: "rgba(234, 88, 12, 0.14)",
            borderColor: "rgba(234, 88, 12, 0.75)",
            duration: 0.3,
            ease: "power3.out",
          });
          gsap.to(dot, {
            scale: 0.65,
            opacity: visibleRef.current ? 1 : 0,
            duration: 0.25,
            ease: "power2.out",
          });
          return;
        }

        // default
        gsap.to(ring, {
          width: 36,
          height: 36,
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(234, 88, 12, 0.55)",
          duration: 0.3,
          ease: "power3.out",
        });
        gsap.to(dot, {
          scale: 1,
          opacity: visibleRef.current ? 1 : 0,
          duration: 0.25,
          ease: "power2.out",
        });
      };

      const onMouseMove = (e: MouseEvent) => {
        if (!visibleRef.current) {
          visibleRef.current = true;
          gsap.to([dot, ring], { opacity: 1, duration: 0.25, ease: "power2.out" });
        }
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
      };

      const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        const viewTarget = target.closest<HTMLElement>(
          '[data-cursor="view"], [data-cursor="explore"], .cursor-hover-card'
        );
        if (viewTarget) {
          const customLabel =
            viewTarget.getAttribute("data-cursor") === "explore" ? "EXPLORE" : "VIEW";
          applyMode("view", customLabel);
          return;
        }

        const interactiveTarget = target.closest<HTMLElement>(
          'a, button, [role="button"]'
        );
        if (interactiveTarget) {
          applyMode("interactive");
          return;
        }

        applyMode("default");
      };

      const onMouseDown = () => {
        const baseScale = modeRef.current === "interactive" ? 1.7 : 1;
        gsap.to(ring, {
          scale: baseScale * 0.82,
          duration: 0.14,
          ease: "power2.out",
        });
        gsap.to(dot, {
          scale: 0.75,
          duration: 0.14,
          ease: "power2.out",
        });
      };

      const onMouseUp = () => {
        const targetScale = modeRef.current === "interactive" ? 1.7 : 1;
        gsap.to(ring, {
          scale: targetScale,
          duration: 0.4,
          ease: "elastic.out(1, 0.5)",
        });
        if (modeRef.current !== "view") {
          gsap.to(dot, {
            scale: modeRef.current === "interactive" ? 0.65 : 1,
            duration: 0.35,
            ease: "elastic.out(1, 0.5)",
          });
        }
      };

      const onDocLeave = () => {
        visibleRef.current = false;
        gsap.to([dot, ring], { opacity: 0, duration: 0.25, ease: "power2.out" });
      };

      const onDocEnter = () => {
        visibleRef.current = true;
        gsap.to(ring, { opacity: 1, duration: 0.25, ease: "power2.out" });
        if (modeRef.current !== "view") {
          gsap.to(dot, { opacity: 1, duration: 0.25, ease: "power2.out" });
        }
      };

      document.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseover", onMouseOver, { passive: true });
      document.addEventListener("mousedown", onMouseDown);
      document.addEventListener("mouseup", onMouseUp);
      document.documentElement.addEventListener("mouseleave", onDocLeave);
      document.documentElement.addEventListener("mouseenter", onDocEnter);

      return () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseover", onMouseOver);
        document.removeEventListener("mousedown", onMouseDown);
        document.removeEventListener("mouseup", onMouseUp);
        document.documentElement.removeEventListener("mouseleave", onDocLeave);
        document.documentElement.removeEventListener("mouseenter", onDocEnter);
      };
    });

    return () => ctx.revert();
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Outer Trailing Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border-[1.5px] border-[#EA580C]/55 shadow-[0_0_16px_rgba(245,158,11,0.22)] backdrop-blur-[2px] flex items-center justify-center will-change-transform"
      >
        <span
          ref={labelRef}
          className="opacity-0 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FAF7F2] select-none"
        >
          VIEW
        </span>
      </div>

      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#EA580C] ring-1 ring-white/85 will-change-transform"
      />
    </div>
  );
}
