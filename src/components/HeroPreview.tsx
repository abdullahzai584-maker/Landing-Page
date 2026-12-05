"use client";

import {
  ArrowUpRight,
  Bot,
  CalendarCheck,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

const stats = [
  { label: "Active students", value: "248", delta: "+12%", icon: Users },
  { label: "Fees collected", value: "Rs. 1.8M", delta: "+8%", icon: Wallet },
  { label: "Attendance", value: "96%", delta: "+3%", icon: CalendarCheck },
];

const nav = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Students", icon: Users },
  { label: "Fees", icon: Wallet },
  { label: "Schedule", icon: CalendarCheck },
];

/** Enlarged product window used as the hero visual. */
export default function HeroPreview() {
  return (
    <div className="rise relative mx-auto mt-16 max-w-4xl sm:mt-20">
      <div className="pointer-events-none absolute -inset-x-16 -top-16 bottom-0 -z-10 rounded-[48px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.4),transparent_68%)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 right-0 -z-10 h-64 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.22),transparent_72%)] blur-3xl" />

      <div className="glass-card overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]">
        {/* window chrome */}
        <div className="flex h-10 items-center gap-3 border-b border-white/[0.08] bg-white/[0.03] px-4">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          <div className="mx-auto flex h-5 items-center rounded-md border border-white/[0.07] bg-black/30 px-3 font-mono text-[9px] text-zinc-500">
            app.ourservice.io / dashboard
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600" />
        </div>

        <div className="grid gap-5 p-4 sm:grid-cols-[160px_1fr] sm:p-5">
          {/* sidebar */}
          <aside className="hidden flex-col gap-1 sm:flex">
            <div className="mb-3 flex items-center gap-2 px-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-white/10 text-[10px] font-bold text-white">
                O
              </span>
              <span className="text-[11px] font-semibold tracking-tight text-zinc-200">
                Our Service
              </span>
            </div>
            {nav.map(({ label, icon: Icon, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] transition ${
                  active
                    ? "border border-white/10 bg-white/[0.08] text-white"
                    : "text-zinc-500"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </div>
            ))}
            <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 text-[9px] text-zinc-400">
              <Bot className="h-3.5 w-3.5 text-indigo-300" />
              AI Assistant
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
            </div>
          </aside>

          {/* main dashboard */}
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[13px] font-semibold tracking-tight text-white">
                  Good morning, Alex
                </div>
                <div className="text-[9px] text-zinc-500">
                  Here&apos;s what&apos;s happening today
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-2.5 py-1 text-[9px] font-medium text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                All systems live
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {stats.map(({ label, value, delta, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3"
                >
                  <div className="flex items-center justify-between text-zinc-500">
                    <Icon className="h-3.5 w-3.5" />
                    <span className="text-[8px] text-emerald-300/90">{delta}</span>
                  </div>
                  <div className="mt-2 text-lg font-semibold tracking-tight text-white">
                    {value}
                  </div>
                  <div className="text-[9px] text-zinc-500">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-zinc-300">
                    Revenue overview
                  </span>
                  <TrendingUp className="h-3.5 w-3.5 text-zinc-500" />
                </div>
                <div className="mt-3 flex h-20 items-end gap-1.5">
                  {[38, 52, 44, 68, 58, 82, 72, 94, 78, 88].map((height, i) => (
                    <span
                      key={i}
                      className="bar-live flex-1 rounded-sm bg-gradient-to-t from-indigo-500/10 via-indigo-400/40 to-indigo-200/80"
                      style={{
                        height: `${height}%`,
                        animationDelay: `${i * 0.12}s`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
                <div className="text-[10px] font-medium text-zinc-300">
                  Up next
                </div>
                <div className="mt-3 space-y-2.5">
                  {[
                    { time: "10:30", text: "Batch A · Attendance" },
                    { time: "12:00", text: "Fee review · 14 pending" },
                    { time: "15:45", text: "Parent meeting" },
                  ].map(({ time, text }) => (
                    <div key={time} className="flex items-center gap-2">
                      <span className="font-mono text-[8px] text-zinc-500">
                        {time}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-300/80" />
                      <span className="truncate text-[9px] text-zinc-400">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.07] pt-3 text-[9px] text-zinc-400">
                  <Sparkles className="h-3 w-3 text-indigo-300" />
                  Ask AI to summarize
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
