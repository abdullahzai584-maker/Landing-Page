const items = [
  "Custom SaaS Portals",
  "Role-Based Access",
  "AI Assistant",
  "Fast Delivery",
  "Automated Workflows",
  "Built to Scale",
  "Modern Web Systems",
];

export default function Ticker() {
  return (
    <div className="relative z-20 overflow-hidden border-y border-white/[0.07] bg-white/[0.02] py-3.5" aria-label="Our capabilities">
      <div className="ticker-track flex w-max">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-4 pr-12 font-mono text-[11px] tracking-[0.22em] text-zinc-500 uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/80" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
