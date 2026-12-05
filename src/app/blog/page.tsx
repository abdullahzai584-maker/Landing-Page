"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, ArrowRight, Sparkles } from "lucide-react";

import { posts } from "@/lib/posts";

export default function Blog() {
  const [featured, ...rest] = posts;

  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs tracking-[0.28em] text-indigo-300 uppercase">Our Journal</span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Insights From The <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Future</span>
          </h1>
          <p className="mt-4 text-slate-400">
            Engineering stories, strategy notes and behind-the-scenes from the team that builds digital products for the next century.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -6 }}
          className="glass mt-14 overflow-hidden rounded-3xl"
        >
          <div className="h-56 bg-gradient-to-br from-indigo-600/40 via-violet-600/20 to-cyan-500/20" />
          <div className="p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono tracking-wider text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-indigo-300 uppercase"><Sparkles className="h-3.5 w-3.5" /> Featured</span>
              <span className="inline-flex items-center gap-1.5 uppercase"><Calendar className="h-3.5 w-3.5" /> {featured.date}</span>
              <span className="inline-flex items-center gap-1.5 uppercase"><Clock className="h-3.5 w-3.5" /> {featured.readTime}</span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{featured.title}</h2>
            <p className="mt-4 text-slate-400">{featured.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {featured.tags.map((t) => (
                <span key={t} className="rounded-md border border-slate-700 bg-slate-900/60 px-2.5 py-1 font-mono text-[10px] text-slate-300">{t}</span>
              ))}
            </div>
          </div>
        </motion.article>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="glass flex flex-col rounded-2xl p-7"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">{p.category}</span>
              <h3 className="mt-3 flex-1 text-lg font-bold text-white">{p.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{p.excerpt}</p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 uppercase"><Calendar className="h-3.5 w-3.5" /> {p.date}</span>
                <span className="inline-flex items-center gap-1.5 uppercase"><Clock className="h-3.5 w-3.5" /> {p.readTime}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 text-center"
        >
          <a href="/" className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition hover:text-indigo-200">
            Back to Home
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
