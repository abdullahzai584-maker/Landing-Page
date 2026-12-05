"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="rise fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-6">
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-2xl border px-3 py-2.5 backdrop-blur-xl transition-all duration-500 sm:px-4 ${
          scrolled
            ? "border-white/10 bg-ink/80 shadow-[0_16px_44px_-18px_rgba(0,0,0,0.95)]"
            : "border-white/[0.08] bg-white/[0.025]"
        }`}
      >
        <a href="#top" aria-label="Our Service home">
          <BrandLogo className="h-8 w-8" />
        </a>

        <div className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="magnetic group hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_22px_-8px_rgba(255,255,255,0.65)] sm:inline-flex"
          >
            Book a Demo
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:text-white sm:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="rise mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-2 backdrop-blur-xl sm:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-lg bg-white px-3 py-2.5 text-center text-sm font-semibold text-black"
          >
            Book a Demo
          </a>
        </div>
      )}
    </header>
  );
}
