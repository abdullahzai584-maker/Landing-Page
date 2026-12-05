"use client";

import { useEffect } from "react";

export default function ScrollFX() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = document.querySelector<HTMLElement>(".scroll-progress");
    let raf = 0;

    // 1) GPU-only scroll progress bar
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        bar?.style.setProperty("--progress", String(p));
        raf = 0;
      });
    };

    if (reduce) {
      document.querySelectorAll<HTMLElement>(".rise").forEach((el) => el.classList.add("in-view"));
    } else {
      document.body.classList.add("reveal-on-scroll");
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
      document.querySelectorAll<HTMLElement>(".rise").forEach((el) => io.observe(el));
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      return () => {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(raf);
      };
    }
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
