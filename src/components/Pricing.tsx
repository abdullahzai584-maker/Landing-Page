"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter Web Presence",
    tagline: "Launch your digital footprint fast.",
    monthly: 6999,
    yearly: 5599,
    features: ["Landing page + CMS", "1 Core Service Page", "Basic SEO setup", "WhatsApp Business integration"],
    cta: "Start Project",
    featured: false,
  },
  {
    name: "Business Management Portal",
    tagline: "Run your institute / salon / store from one dashboard.",
    monthly: 10000,
    yearly: 8000,
    features: [
      "Core management modules",
      "Role-based access (Owner/Staff/Client)",
      "Booking / fee / CRM engine",
      "Automated workflows & reports",
      "WhatsApp notifications",
    ],
    cta: "Book Free Demo",
    featured: true,
  },
  {
    name: "Custom Enterprise SaaS",
    tagline: "Fully bespoke platform for scaling brands.",
    monthly: 0,
    yearly: 0,
    features: ["Unlimited modules & custom logic", "Dedicated dev team & architecture", "AI assistant & advanced analytics", "SLA & priority support"],
    cta: "Talk to Us",
    featured: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="rise mx-auto max-w-2xl text-center">
          <span className="font-mono text-[10px] tracking-[0.28em] text-indigo-300 uppercase">Modular Pricing</span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
            Transparent Pricing, <span className="text-gradient">Zero Surprise Bills</span>
          </h2>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span className={`text-sm font-medium ${!yearly ? "text-white" : "text-zinc-500"}`}>Monthly</span>
          <button
            onClick={() => setYearly(!yearly)}
            aria-label="Toggle monthly or yearly billing"
            className={`relative h-7 w-12 rounded-full border transition-all duration-300 ${yearly ? "border-indigo-400/60 bg-indigo-500/40" : "border-white/10 bg-white/[0.06]"}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all duration-300 ${yearly ? "left-6" : "left-1"}`} />
          </button>
          <span className={`text-sm font-medium ${yearly ? "text-white" : "text-zinc-500"}`}>
            Yearly <span className="text-emerald-400">−20%</span>
          </span>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={`rise glass-card flex flex-col rounded-2xl p-7 ${p.featured ? "gradient-border" : ""}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {p.featured && (
                <div className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-1 text-[10px] font-bold tracking-wide text-white uppercase shadow-lg">
                  <Sparkles className="h-3 w-3" /> Most Popular
                </div>
              )}
              <h3 className="text-lg font-semibold tracking-tight text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-zinc-400">{p.tagline}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-mono text-4xl font-semibold tracking-tight text-white">
                  {p.monthly === 0 ? "Custom" : `PKR ${(yearly ? p.yearly : p.monthly).toLocaleString()}`}
                </span>
                {p.monthly > 0 && <span className="pb-1.5 text-sm text-zinc-500">/ month</span>}
              </div>
              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-indigo-300" : "text-cyan-400"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`magnetic mt-8 rounded-xl px-5 py-3 text-center text-sm font-semibold transition ${
                  p.featured
                    ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white"
                    : "border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
