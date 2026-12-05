"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import {
  CoachingPreview,
  CustomPreview,
} from "./Previews";

interface Project {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  Preview: React.ComponentType;
  actionLabel: string;
  actionMessage: string;
  liveUrl?: string;
  wide?: boolean;
}

const projects: Project[] = [
  {
    id: "coaching",
    eyebrow: "SaaS PORTAL",
    title: "Coaching & Institute Management Portal",
    description:
      "Role-based dashboards, fee & attendance tracking, and a built-in AI assistant.",
    features: ["Owner / Teacher / Student", "Fees & attendance", "AI assistant"],
    Preview: CoachingPreview,
    actionLabel: "Open Live Portal",
    liveUrl: "https://new-coaching-portalll-nine.vercel.app/",
    actionMessage:
      "Hi Our Service! I'd like a demo of the Coaching & Institute Management Portal.",
    wide: true,
  },
  {
    id: "school",
    eyebrow: "SaaS PORTAL",
    title: "School Management Portal",
    description:
      "Student records, attendance, fee management and academic reports in one clean dashboard.",
    features: ["Student records", "Attendance", "Fee management"],
    Preview: CoachingPreview,
    actionLabel: "Open Live Portal",
    liveUrl: "https://our-service-portal.vercel.app/",
    actionMessage: "Hi Our Service! I'd like a demo of the School Management Portal.",
  },
  {
    id: "custom",
    eyebrow: "BUILT ON DEMAND",
    title: "Custom SaaS & Business Portals",
    description:
      "Tailored web applications shaped around the way your business actually works.",
    features: ["Custom workflows", "Role-based access", "Scalable architecture"],
    Preview: CustomPreview,
    actionLabel: "Start a Project",
    actionMessage: "Hi Our Service! I'd like to start a custom SaaS project.",
  },
];

function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: (project: Project) => void;
}) {
  const Preview = project.Preview;

  const intro = (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
            {project.eyebrow}
          </span>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">
            {project.title}
          </h3>
        </div>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onPreview(project)}
            aria-label={`Preview ${project.title}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/25 hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>
    </>
  );

  const footer = (
    <div className="mt-auto pt-5">
      <ul className="flex flex-wrap gap-1.5">
        {project.features.map((feature) => (
          <li
            key={feature}
            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-[10px] text-zinc-400"
          >
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
          >
            <Play className="h-3 w-3" />
            Live Preview
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onPreview(project)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
          >
            <Play className="h-3 w-3" />
            Live Preview
          </button>
        )}
        <a
          href={project.liveUrl || whatsappLink(project.actionMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-black transition hover:bg-zinc-100"
        >
          {project.actionLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <article
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
      className={`rise glass-card group rounded-2xl p-5 sm:p-6 ${
        project.wide ? "md:col-span-2" : ""
      }`}
    >
      {project.wide ? (
        <div className="flex h-full flex-col md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-8">
          <div className="flex flex-col">
            {intro}
            {footer}
          </div>
          <div className="mt-5 md:mt-0">
            <Preview />
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          {intro}
          <div className="mt-5">
            <Preview />
          </div>
          {footer}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  const ActivePreview = active?.Preview;

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-24">
      <div className="rise max-w-xl">
        <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
          What we&apos;ve built
        </span>
        <h2 className="text-metallic mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
          Our Live Solutions
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Purpose-built tools for the way your business actually runs.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onPreview={setActive}
          />
        ))}
      </div>

      {active && ActivePreview && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="rise glass-card relative w-full max-w-xl rounded-2xl p-5 sm:p-7"
          >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                {active.eyebrow}
              </span>
              <h3 className="mt-2 pr-10 text-xl font-semibold tracking-[-0.03em] text-white">
                {active.title}
              </h3>
              <div className="mt-6">
                <ActivePreview />
              </div>
              <a
                href={whatsappLink(active.actionMessage)}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-xs font-semibold text-black transition hover:bg-zinc-100"
              >
                {active.actionLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
          </div>
        </div>
      )}
    </section>
  );
}
