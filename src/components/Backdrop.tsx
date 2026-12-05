"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; vx: number; vy: number; r: number };

export default function Backdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, dots: Dot[] = [];
    let mx = 0.5, my = 0.5, running = true;

    const resize = () => {
      const scale = 0.5;
      w = Math.ceil(window.innerWidth * scale);
      h = Math.ceil(window.innerHeight * scale);
      canvas.width = w;
      canvas.height = h;
      const count = window.innerWidth <= 640 ? 10 : 24;
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        r: Math.random() * 1 + 0.3,
      }));
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (!reduce) {
          d.x += d.vx + (mx - 0.5) * 0.02;
          d.y += d.vy + (my - 0.5) * 0.02;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(148,163,184,0.28)";
        ctx.fill();
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i], b = dots[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = dx * dx + dy * dy;
          if (dist < 8000) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(99,102,241,${0.1 * (1 - dist / 8000)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian">
      {/* restrained professional mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_40%_at_20%_0%,rgba(79,70,229,0.16),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_90%_15%,rgba(6,182,212,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_60%_100%,rgba(124,58,237,0.08),transparent_70%)]" />

      {/* soft ambient depth */}
      <div className="animate-aurora absolute left-1/3 top-[-380px] h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,229,0.22),transparent_72%)] blur-[120px]" />
      <div className="animate-aurora absolute -right-[10%] top-[260px] h-[520px] w-[680px] rounded-full bg-[radial-gradient(closest-side,rgba(6,182,212,0.12),transparent_72%)] blur-[120px] [animation-delay:-10s]" />

      {/* subtle architectural grid + faint constellation */}
      <div className="cyber-grid absolute inset-0 opacity-60" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-obsidian/90" />
    </div>
  );
}
