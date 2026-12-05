"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  FileSpreadsheet,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { whatsappLink } from "@/lib/site";

const wa = (text: string) => whatsappLink(text);

/* 2 — SOCIAL PROOF BAR */
export function SocialProof() {
  const items = [
    { value: "500+", label: "Businesses automated" },
    { value: "4.9/5", label: "Average client rating" },
    { value: "20+", label: "Industries served" },
    { value: "24/7", label: "Cloud uptime" },
  ];
  return (
    <section className="border-y border-white/[0.07] bg-white/[0.02] py-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 sm:px-6 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.label} className="text-center">
            <div className="font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">{i.value}</div>
            <div className="mt-1 text-[10px] tracking-[0.16em] text-zinc-500 uppercase">{i.label}</div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl items-center justify-center gap-1 px-5 text-amber-300">
        {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
        <span className="ml-2 text-xs text-zinc-400">Trusted by institutes, academies and growing businesses</span>
      </div>
    </section>
  );
}

/* 3 — PROBLEM vs SOLUTION */
export function ProblemSolution() {
  const problems = [
    "Student or client data scattered across WhatsApp, registers and spreadsheets?",
    "Manual fee and booking follow-ups eating hours every single week?",
    "No separate views for owners, staff and clients — everyone sees everything?",
    "Decisions delayed because reports aren't live or trustworthy?",
  ];
  const solutions = [
    "One clean dashboard for records, fees, attendance and bookings.",
    "Automated reminders and workflows that run while you focus on growth.",
    "Role-based access for Owner, Staff and Client — secure by design.",
    "Real-time reports and AI summaries available on mobile and desktop.",
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
      <div className="rise mx-auto max-w-2xl text-center">
        <span className="font-mono text-[10px] tracking-[0.24em] text-rose-300 uppercase">The Problem</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">You didn&apos;t start a business to fight spreadsheets.</h2>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <div className="rise glass-card rounded-2xl p-7">
          <div className="flex items-center gap-2 text-rose-300"><FileSpreadsheet className="h-5 w-5" /><span className="font-mono text-xs tracking-[0.2em] uppercase">Today, the hard way</span></div>
          <ul className="mt-6 space-y-4">
            {problems.map((p) => <li key={p} className="flex gap-3 text-sm leading-relaxed text-zinc-400"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/70" />{p}</li>)}
          </ul>
        </div>
        <div className="rise glass-card rounded-2xl p-7" style={{ animationDelay: "0.08s" }}>
          <div className="flex items-center gap-2 text-emerald-300"><Rocket className="h-5 w-5" /><span className="font-mono text-xs tracking-[0.2em] uppercase">With OUR SERVICE</span></div>
          <ul className="mt-6 space-y-4">
            {solutions.map((s) => <li key={s} className="flex gap-3 text-sm leading-relaxed text-zinc-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{s}</li>)}
          </ul>
        </div>
      </div>
      <div className="mt-8 text-center">
        <a href={wa("Hi Our Service! Show me how this solves my workflow.")} target="_blank" rel="noopener noreferrer" className="magnetic inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black">
          See It On Your Workflow <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

/* 4 — BENEFITS (feature → outcome) */
export function Benefits() {
  const rows = [
    { icon: LayoutDashboard, feature: "Unified dashboard", benefit: "See fees, attendance, bookings and staff in one place — no more tab switching." },
    { icon: Users, feature: "Role-based access", benefit: "Owners, staff and clients get exactly the right view — secure and distraction-free." },
    { icon: Bot, feature: "AI assistant", benefit: "Ask questions in plain language and get instant summaries instead of digging through reports." },
    { icon: BarChart3, feature: "Live analytics", benefit: "Spot revenue gaps early and make decisions the same day, not next month." },
    { icon: Clock3, feature: "Automation", benefit: "Reminders and follow-ups run on their own — save 10+ hours every week." },
    { icon: Globe2, feature: "Mobile-first", benefit: "Run operations from your phone, whether you're at the counter or on the move." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise mx-auto max-w-2xl text-center">
        <span className="font-mono text-[10px] tracking-[0.24em] text-indigo-300 uppercase">Benefits</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Features are nice. Results are what you actually buy.</h2>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ icon: Icon, feature, benefit }, i) => (
          <div key={feature} className="rise glass-card rounded-2xl p-6" style={{ animationDelay: `${i * 0.05}s` }}>
            <Icon className="h-5 w-5 text-indigo-300" />
            <h3 className="mt-4 text-sm font-semibold text-white">{feature}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{benefit}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 5 — TESTIMONIALS / CASE STUDIES */
export function Testimonials() {
  const reviews = [
    { who: "Academy owner", text: "We moved 400+ students onto one portal. Fee follow-ups dropped overnight and parents finally get clear updates.", tag: "Coaching portal" },
    { who: "School administrator", text: "Attendance, notices and reports are now in one place. Our staff stopped using three different apps.", tag: "School portal" },
    { who: "Business founder", text: "The custom workflow slice cut our lead-to-assign time from hours to seconds. The team actually uses it daily.", tag: "Custom ERP" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise max-w-2xl">
        <span className="font-mono text-[10px] tracking-[0.24em] text-amber-300 uppercase">Proof, not promises</span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">What operators say after switching.</h2>
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <figure key={r.who} className="rise glass-card rounded-2xl p-6" style={{ animationDelay: `${i * 0.06}s` }}>
            <div className="flex gap-1 text-amber-300">{Array.from({ length: 5 }).map((_, s) => <Star key={s} className="h-3.5 w-3.5 fill-current" />)}</div>
            <blockquote className="mt-4 text-sm leading-relaxed text-zinc-200">“{r.text}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-xs font-bold text-white">{r.who.charAt(0)}</span>
              <span><span className="block text-xs font-semibold text-white">{r.who}</span><span className="block text-[10px] text-zinc-500">{r.tag}</span></span>
              <BadgeCheck className="ml-auto h-4 w-4 text-emerald-300" />
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="rise glass-card mt-4 flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><MessageCircle className="h-5 w-5" /></div>
        <div className="flex-1"><div className="text-sm font-semibold text-white">Real feedback, shared with permission</div><p className="mt-1 text-xs text-zinc-400">Ask us for a live walkthrough and unfiltered references in your industry.</p></div>
        <a href={wa("Please share client references for my industry.")} target="_blank" rel="noopener noreferrer" className="magnetic inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-5 text-xs font-semibold text-white">Ask for references <ArrowRight className="h-3.5 w-3.5" /></a>
      </div>
    </section>
  );
}

/* 6 — OFFER / VALUE STACK */
export function Offer() {
  const included = ["Full portal setup", "Role-based dashboards", "Fee / attendance / booking modules", "AI assistant setup", "30-day post-launch support"];
  const bonuses = [
    { name: "Onboarding & data migration", value: "PKR 15,000" },
    { name: "AI workflow templates kit", value: "PKR 10,000" },
    { name: "Branding & domain setup", value: "PKR 7,500" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise glass-card gradient-border rounded-3xl p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <span className="font-mono text-[10px] tracking-[0.24em] text-indigo-300 uppercase">The offer</span>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Everything you need to run operations — from day one.</h2>
            <ul className="mt-7 space-y-3">
              {included.map((i) => <li key={i} className="flex items-center gap-3 text-sm text-zinc-300"><Check className="h-4 w-4 text-cyan-300" />{i}</li>)}
            </ul>
            <div className="mt-8 text-sm text-zinc-400">Starting at <span className="font-mono text-2xl font-semibold text-white">PKR 6,999</span> / month</div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-amber-300"><Sparkles className="h-5 w-5" /><span className="font-mono text-xs tracking-[0.2em] uppercase">Free bonuses</span></div>
            <div className="mt-5 space-y-3">
              {bonuses.map((b) => (
                <div key={b.name} className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                  <span className="text-sm text-zinc-300">{b.name}</span>
                  <span className="shrink-0 font-mono text-xs text-emerald-300"><span className="text-zinc-500 line-through">{b.value}</span> FREE</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-white/[0.04] p-4 text-center font-mono text-lg font-semibold text-white">Total bonus value: <span className="text-emerald-300">PKR 32,500</span></div>
          </div>
        </div>
        <div className="mt-10 text-center">
          <a href={wa("Hi Our Service! I want the starter portal with bonuses.")} target="_blank" rel="noopener noreferrer" className="magnetic inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-8 text-sm font-semibold text-white">Claim Offer <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}

/* 7 — RISK REVERSAL */
export function Guarantee() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise glass-card grid gap-6 rounded-2xl p-8 sm:grid-cols-3 sm:p-10">
        <div className="flex items-start gap-4"><ShieldCheck className="h-7 w-7 shrink-0 text-emerald-300" /><div><h3 className="text-sm font-semibold text-white">7-day money-back guarantee</h3><p className="mt-1 text-xs leading-relaxed text-zinc-400">Not happy? Get a full refund, no questions asked.</p></div></div>
        <div className="flex items-start gap-4"><LayoutDashboard className="h-7 w-7 shrink-0 text-indigo-300" /><div><h3 className="text-sm font-semibold text-white">Free live demo first</h3><p className="mt-1 text-xs leading-relaxed text-zinc-400">See a working portal for your workflow before you decide.</p></div></div>
        <div className="flex items-start gap-4"><GraduationCap className="h-7 w-7 shrink-0 text-cyan-300" /><div><h3 className="text-sm font-semibold text-white">No tech experience needed</h3><p className="mt-1 text-xs leading-relaxed text-zinc-400">We set everything up and train your team.</p></div></div>
      </div>
    </section>
  );
}

/* 8 — URGENCY / SCARCITY */
export function Urgency() {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(end.getTime() - now.getTime(), 0);
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setLeft(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise glass-card flex flex-col items-center gap-5 rounded-2xl p-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] text-rose-300 uppercase">Limited onboarding slots</span>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-white">Only 5 implementation slots left this week.</h2>
          <p className="mt-2 text-sm text-zinc-400">Today&apos;s offer price ends in <span className="font-mono text-white">{left || "--:--:--"}</span></p>
        </div>
        <a href={wa("Reserve one of this week's implementation slots.")} target="_blank" rel="noopener noreferrer" className="magnetic inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black">Reserve My Slot <ArrowRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}

/* 9 — FAQ (native details = zero JS) */
export function FAQ() {
  const qs = [
    { q: "How quickly can our portal go live?", a: "Most institute and coaching portals are live within 7–10 working days. Custom ERP builds are scoped after a free discovery call." },
    { q: "Will it work on mobile?", a: "Yes. Every portal is mobile-first — owners, staff and clients can use it on any phone, tablet or desktop." },
    { q: "Do we need technical staff to run it?", a: "No. We set it up, migrate your data and train your team. The AI assistant handles routine queries." },
    { q: "What about payment and support?", a: "Monthly or yearly billing, no hidden setup fee. Every plan includes 30-day post-launch support and 24/7 cloud monitoring." },
    { q: "Can you build something completely custom?", a: "Yes — that's our Custom Enterprise SaaS tier, shaped around your exact workflow and role structure." },
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise text-center"><span className="font-mono text-[10px] tracking-[0.24em] text-indigo-300 uppercase">FAQs</span><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Clear answers before you decide.</h2></div>
      <div className="mt-10 space-y-3">
        {qs.map((item) => (
          <details key={item.q} className="rise glass-card group rounded-xl px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-white">
              {item.q}<ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* 10 — FINAL CTA */
export function FinalCTA() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise glass-card gradient-border relative overflow-hidden rounded-3xl p-10 text-center sm:p-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />
        <Sparkles className="mx-auto h-6 w-6 text-indigo-300" />
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Ready to run your business smartly?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">Book a free live demo. We&apos;ll show your school, coaching or business workflows inside a working portal.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={wa("Hi Our Service! Book my free live demo.")} target="_blank" rel="noopener noreferrer" className="magnetic inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-7 text-sm font-semibold text-white">Book Free Demo <ArrowRight className="h-4 w-4" /></a>
          <a href="https://wa.me/+923213091550" target="_blank" rel="noopener noreferrer" className="magnetic inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-7 text-sm font-semibold text-white"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
        </div>
        <div className="mt-7 font-mono text-xs text-zinc-500">+92 3213091550 &nbsp;·&nbsp; 7-day money-back guarantee &nbsp;·&nbsp; <a href="#faq" className="hover:text-white">FAQs</a></div>
      </div>
    </section>
  );
}
