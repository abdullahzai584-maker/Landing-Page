"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

/** Small browser frame shared by every bento-card mockup. */
function Window({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-ink shadow-[0_24px_70px_-30px_rgba(0,0,0,0.95)]">
      <div className="flex h-8 items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-3">
        <div className="flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
        </div>
        <span className="font-mono text-[9px] tracking-wide text-zinc-600">
          {label}
        </span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

type Role = "Owner" | "Teacher" | "Student";

const roleSummary: Record<Role, string> = {
  Owner: "Revenue 92% · 248 active students",
  Teacher: "12 classes today · 96% attendance",
  Student: "Fees clear · 4 assignments due",
};

/** Role switcher + live stats for the coaching portal. */
export function CoachingPreview() {
  const [role, setRole] = useState<Role>("Owner");

  return (
    <Window label="coaching / dashboard">
      <div className="flex gap-3">
        <div className="hidden w-9 shrink-0 flex-col gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2 sm:flex">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full ${i === 0 ? "w-6 bg-zinc-300" : "w-4 bg-white/15"}`}
            />
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium text-zinc-300">
              Overview
            </span>
            <div className="flex gap-0.5 rounded-md border border-white/[0.07] bg-black/40 p-0.5">
              {(["Owner", "Teacher", "Student"] as Role[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`rounded px-1.5 py-0.5 text-[8px] transition ${
                    role === item
                      ? "bg-white/15 text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-1.5 text-[9px] text-zinc-500">{roleSummary[role]}</p>

          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[
              { label: "Students", value: "248" },
              { label: "Fees", value: "92%" },
              { label: "Attendance", value: "96%" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-md border border-white/[0.07] bg-white/[0.02] p-2"
              >
                <div className="text-[8px] text-zinc-500">{label}</div>
                <div className="mt-0.5 text-[13px] font-semibold tracking-tight text-zinc-100">
                  {value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex h-12 items-end gap-1.5">
            {[42, 68, 55, 88, 64, 96, 74].map((height, i) => (
              <span
                key={i}
                className="bar-live flex-1 rounded-sm bg-gradient-to-t from-white/[0.04] to-white/35"
                style={{ height: `${height}%`, animationDelay: `${i * 0.16}s` }}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1.5">
            <Sparkles className="h-2.5 w-2.5 shrink-0 text-indigo-300" />
            <span className="truncate text-[9px] text-zinc-400">
              Ask AI — summarize this month
            </span>
          </div>
        </div>
      </div>
    </Window>
  );
}

const bookings = [
  { time: "09:30", name: "Haircut · Ayesha", staff: "S1" },
  { time: "11:00", name: "Facial · Hina", staff: "S2" },
  { time: "13:15", name: "Color · Sara", staff: "S1" },
];

/** Appointment list + billing total for the salon app. */
export function SalonPreview() {
  const [active, setActive] = useState(0);

  return (
    <Window label="salon / bookings">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[10px] font-medium text-zinc-300">
            Today&apos;s Bookings
          </div>
          <div className="text-[8px] text-zinc-500">
            14 slots · 3 staff online
          </div>
        </div>
        <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[9px] font-medium text-zinc-300">
          + New
        </span>
      </div>

      <div className="mt-3 space-y-1.5">
        {bookings.map((booking, i) => (
          <button
            key={booking.time}
            type="button"
            onClick={() => setActive(i)}
            className={`flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left transition ${
              active === i
                ? "border-white/20 bg-white/[0.06]"
                : "border-white/[0.06] bg-white/[0.02] hover:border-white/15"
            }`}
          >
            <span className="font-mono text-[9px] text-zinc-400">
              {booking.time}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
            <span className="flex-1 truncate text-[9px] text-zinc-300">
              {booking.name}
            </span>
            <span className="grid h-4 w-4 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[7px] text-zinc-400">
              {booking.staff}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5">
        <span className="text-[9px] text-zinc-500">Daily billing</span>
        <span className="text-[12px] font-semibold tracking-tight text-zinc-100">
          Rs. 48,200
        </span>
      </div>
    </Window>
  );
}

const workflowNodes = [
  { label: "New lead", symbol: "→" },
  { label: "Auto-assign", symbol: "◇" },
  { label: "Notify team", symbol: "✓" },
];

/** Workflow canvas for tailored SaaS builds. */
export function CustomPreview() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <Window label="studio / workflow">
      <div className="relative flex items-start justify-between gap-2">
        <div className="absolute left-[14%] right-[14%] top-[18px] h-px bg-gradient-to-r from-white/[0.04] via-white/20 to-white/[0.04]" />
        {workflowNodes.map((node, i) => (
          <div
            key={node.label}
            className="relative z-10 flex flex-1 flex-col items-center gap-1.5"
          >
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onClick={() => setActive(i)}
              aria-label={node.label}
              className={`grid h-9 w-9 place-items-center rounded-lg border text-[12px] transition ${
                active === i
                  ? "border-white/35 bg-white/[0.09] text-white shadow-[0_0_20px_-6px_rgba(255,255,255,0.55)]"
                  : "border-white/10 bg-white/[0.03] text-zinc-400"
              }`}
            >
              {node.symbol}
            </button>
            <span className="text-[8px] text-zinc-500">{node.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-1 rounded-lg border border-white/[0.07] bg-black/30 p-2.5 font-mono text-[8px] leading-relaxed">
        <div>
          <span className="text-indigo-300">const</span>{" "}
          <span className="text-zinc-300">portal</span>{" "}
          <span className="text-zinc-500">=</span>{" "}
          <span className="text-zinc-400">createWorkflow</span>
          <span className="text-zinc-500">{"({"}</span>
        </div>
        <div className="pl-3">
          <span className="text-zinc-500">trigger:</span>{" "}
          <span className="text-zinc-300">&quot;form.submit&quot;</span>
          <span className="text-zinc-500">,</span>
        </div>
        <div className="pl-3">
          <span className="text-zinc-500">automate:</span>{" "}
          <span className="text-indigo-300">true</span>
          <span className="text-zinc-500">,</span>
        </div>
        <div className="text-zinc-500">{"});"}</div>
      </div>
    </Window>
  );
}
