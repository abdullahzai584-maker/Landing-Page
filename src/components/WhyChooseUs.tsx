"use client";

import { useEffect, useRef } from "react";

const metrics = [
  { value: 99.9, suffix: "%", label: "Uptime", decimals: 1 },
  { value: 50, prefix: "<", suffix: "ms", label: "Response Time", decimals: 0 },
  { value: 24, suffix: "/7", label: "Cloud Sync", decimals: 0 },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const decimals = Number(el.dataset.decimals || 0);
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / 1400, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section id="why" ref={ref} className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="glass-card grid gap-6 rounded-2xl px-6 py-10 sm:grid-cols-3 sm:px-10">
        {metrics.map((m) => (
          <div key={m.label} className="text-center">
            <div className="font-mono text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {m.prefix}
              <span data-count={m.value} data-decimals={m.decimals}>0</span>
              {m.suffix}
            </div>
            <div className="mt-2 text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
