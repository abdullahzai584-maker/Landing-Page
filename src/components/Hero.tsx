"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import HeroPreview from "./HeroPreview";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", String(x));
        el.style.setProperty("--my", String(y));
        el.style.setProperty("--cx", `${e.clientX}px`);
        el.style.setProperty("--cy", `${e.clientY}px`);
        raf = 0;
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--straight", String(Math.min(window.scrollY / 260, 1)));
        raf = 0;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-40 pt-32 text-center sm:px-6"
    >
      <div
        className="rise inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-emerald-200 uppercase"
        style={{ animationDelay: "0s" }}
      >
        <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-300" />
        Next-Gen Business Automation
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10 cursor-aura" />

      <div className="relative z-10 flex flex-col items-center mouse-3d">
        <h1
          className="rise mt-8 max-w-5xl text-[2.7rem] font-semibold leading-[1.03] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.9rem]"
          style={{ animationDelay: "0.08s" }}
        >
          School, Coaching &amp; Business Portals{" "}
          <span className="text-gradient">Built to Run Themselves.</span>
        </h1>

        <p
          className="rise mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base"
          style={{ animationDelay: "0.12s" }}
        >
          Custom management systems with role-based dashboards, fee &amp; booking
          automation and AI assistance — made for institutes, academies and
          growing businesses, not generic software.
        </p>

        <div
          className="rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.16s" }}
        >
          <a
            href="https://wa.me/+923213091550?text=Hi%20Our%20Service!%20Book%20my%20free%20live%20demo."
            target="_blank"
            rel="noopener noreferrer"
            className="magnetic group inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 text-sm font-semibold text-white shadow-[0_0_36px_-8px_rgba(99,102,241,0.85)]"
          >
            Book Free Demo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#projects"
            className="magnetic inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-white backdrop-blur-xl hover:bg-white/[0.08]"
          >
            <Play className="h-3.5 w-3.5" />
            Explore Live Portals
          </a>
        </div>
      </div>

      <div
        className="rise absolute bottom-40 left-8 z-20 flex items-center gap-3 sm:left-12"
        style={{ animationDelay: "0.24s" }}
      >
        <div className="flex -space-x-2">
          <span className="h-7 w-7 rounded-full border-2 border-obsidian bg-[#4f46e5] shadow-[0_0_14px_rgba(79,70,229,0.5)]" />
          <span className="h-7 w-7 rounded-full border-2 border-obsidian bg-[#06b6d4] shadow-[0_0_14px_rgba(6,182,212,0.5)]" />
          <span className="h-7 w-7 rounded-full border-2 border-obsidian bg-[#7c3aed] shadow-[0_0_14px_rgba(124,58,237,0.5)]" />
        </div>
        <span className="text-sm text-zinc-400">25+ businesses already automated</span>
      </div>

      <div className="absolute bottom-6 left-6 z-20 hidden font-mono text-[10px] tracking-wide text-zinc-600 sm:block">
        OUR SERVICE, Inc. © 2026
      </div>
      <div className="absolute bottom-6 right-6 z-20 hidden gap-2 font-mono text-[10px] tracking-wide text-zinc-600 sm:flex">
        <span>Privacy Policy</span>
        <span>|</span>
        <a href="#projects" className="hover:text-white">Explore</a>
      </div>

      <div className="dashboard-3d relative z-10 w-full max-w-5xl">
        <HeroPreview />
      </div>
    </section>
  );
}
