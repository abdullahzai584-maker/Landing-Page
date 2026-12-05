"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, LayoutGrid, FileText, Settings, Users, Activity, Check, X, Eye, GraduationCap, School, Zap, CheckCircle2, ArrowRight, TrendingUp, Wallet } from "lucide-react";
import BrandLogo from "./BrandLogo";

const stats = [
  { label: "Total Revenue", value: "PKR 38.6M", delta: "+24% this quarter" },
  { label: "Active Clients", value: "128", delta: "+9 this month" },
  { label: "Projects Delivered", value: "47", delta: "Last 12 months" },
  { label: "Client Satisfaction", value: "99.2%", delta: "Based on 86 surveys" },
];

const inquiries = [
  { id: "#1042", name: "Marcus Reed", business: "Coaching Institute", source: "Website", status: "New" },
  { id: "#1043", name: "Elena Brooks", business: "Salon Chain", source: "Referral", status: "New" },
  { id: "#1041", name: "David Kim", business: "EdTech Startup", source: "Website", status: "Contacted" },
  { id: "#1038", name: "Sofia Alvarez", business: "Corporate Training", source: "Cold Call", status: "Qualified" },
];

const delivered = [
  { name: "Coaching Portal", tech: "Next.js · MongoDB", status: "Live" },
  { name: "School Management Portal", tech: "Next.js · PostgreSQL", status: "Live" },
];

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-[#030308] text-slate-200">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-800/70 bg-[#05050a] lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-800/70 px-5">
          <BrandLogo className="h-9 w-9 drop-shadow-[0_0_12px_rgba(99,102,241,0.45)]" />
          <span className="font-sans text-lg font-bold tracking-wide text-white">
            OUR <span className="text-indigo-300">SERVICE</span>
          </span>
        </div>
        <nav className="flex-1 space-y-1 px-4 py-6">
          {[
            { icon: LayoutDashboard, label: "Dashboard", active: true },
            { icon: LayoutGrid, label: "Projects", active: false },
            { icon: FileText, label: "Blog", active: false },
            { icon: Users, label: "Inquiries", active: false },
            { icon: Settings, label: "Settings", active: false },
          ].map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                item.active ? "bg-indigo-500/15 text-white border border-indigo-400/30" : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          ))}
        </nav>
        <div className="border-t border-slate-800/70 p-4">
          <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-400 hover:bg-white/5 hover:text-white">
            <Activity className="h-4 w-4" />
            Help & Support
          </a>
        </div>
      </aside>

      <div className="flex-1 lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/70 bg-[#05050a]/80 px-6 backdrop-blur-xl">
          <h1 className="font-sans text-lg font-bold text-white">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="hidden rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] text-emerald-300 uppercase sm:inline-block">
              Live
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 font-mono text-xs font-bold text-white">
              AD
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-8">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
                className="glass rounded-2xl p-6"
              >
                <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">{s.label}</p>
                <p className="mt-2 font-mono text-2xl font-bold text-white">{s.value}</p>
                <p className="mt-1.5 text-xs text-emerald-400">{s.delta}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="glass rounded-2xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-sans text-lg font-bold text-white">Recent Inquiries</h2>
                <a href="#" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-300 hover:text-indigo-200">
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                      <th className="py-3 pr-4 font-medium">ID</th>
                      <th className="py-3 pr-4 font-medium">Name</th>
                      <th className="py-3 pr-4 font-medium">Business</th>
                      <th className="py-3 pr-4 font-medium">Source</th>
                      <th className="py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((r) => (
                      <tr key={r.id} className="border-b border-slate-800/60 last:border-0">
                        <td className="py-3 pr-4 font-mono text-xs text-slate-400">{r.id}</td>
                        <td className="py-3 pr-4 font-medium text-white">{r.name}</td>
                        <td className="py-3 pr-4 text-slate-400">{r.business}</td>
                        <td className="py-3 pr-4 text-slate-400">{r.source}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] ${r.status === "New" ? "bg-cyan-400/10 text-cyan-300" : "bg-indigo-500/10 text-indigo-300"}`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-sans text-lg font-bold text-white">Recently Delivered</h2>
                <a href="#projects" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-300 hover:text-indigo-200">
                  View all <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="space-y-4">
                {delivered.map((p) => (
                  <div key={p.name} className="flex items-center gap-4 rounded-xl border border-slate-800 bg-white/[0.03] p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-400/30">
                      <GraduationCap className="h-5 w-5 text-indigo-300" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.tech}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
