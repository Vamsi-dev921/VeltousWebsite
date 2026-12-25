"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.03 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const activeProperties = [
  {
    code: "SYS-01",
    name: "Chitty Manager",
    domain: "chitty.veltous.com",
    href: "https://chitty.veltous.com/",
    status: "LIVE",
    live: true,
    summary: "Rotating savings & chit fund ledger with real-time audit passbooks.",
  },
  {
    code: "TLS-02",
    name: "Payout Calculator",
    domain: "chitty.veltous.com/calculator",
    href: "https://chitty.veltous.com/calculator",
    status: "TOOL",
    live: true,
    summary: "Public schedule modeler for pot distributions and net yields.",
  },
  {
    code: "LRN-03",
    name: "AI Inference Engineering",
    domain: "learn.veltous.com",
    href: "https://learn.veltous.com/",
    status: "GUIDE",
    live: true,
    summary: "Interactive 29-lesson course on LLM serving, KV cache, batching & latency.",
  },
  {
    code: "APP-04",
    name: "Veltous Scorekeeper",
    domain: "scorekeeper.veltous.com",
    href: "https://scorekeeper.veltous.com/",
    status: "iOS",
    live: false,
    summary: "Universal competitive scoring engine built for tabletop and match play.",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-veltous-border pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-architectural [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <div className="lg:col-span-7">
            <motion.p
              variants={item}
              className="font-mono text-xs tracking-widest uppercase text-zinc-400 mb-5 flex items-center gap-2.5"
            >
              <span className="inline-block w-2 h-2 bg-veltous-accent" />
              Veltous LLC · Systems &amp; Software
            </motion.p>

            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-zinc-100 leading-[1.06] text-balance mb-6"
            >
              Building the Imperishable.
            </motion.h1>

            <motion.p
              variants={item}
              className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed mb-8 sm:mb-10"
            >
              From deterministic financial software to resilient digital
              infrastructure. We engineer practical, verifiable systems designed
              to outlast software cycles.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-veltous-accent hover:bg-veltous-accent-hover rounded-md transition-[background-color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent focus-visible:ring-offset-2 focus-visible:ring-offset-veltous-bg"
              >
                Explore Projects
                <ArrowDown
                  className="w-4 h-4 transition-transform duration-150 motion-safe:group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <a
                href="https://chitty.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-zinc-200 bg-veltous-surface border border-veltous-border hover:border-zinc-600 hover:text-white rounded-md transition-[background-color,border-color,color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent focus-visible:ring-offset-2 focus-visible:ring-offset-veltous-bg"
              >
                Launch Chitty Manager
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-400 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </motion.div>
          </div>

          <motion.aside
            variants={item}
            aria-label="Veltous Product Directory"
            className="lg:col-span-5 border border-veltous-border bg-veltous-surface rounded-lg overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-veltous-border flex items-center justify-between bg-zinc-950/60">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Active Index
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                veltous.com
              </span>
            </div>

            <div className="divide-y divide-veltous-border">
              {activeProperties.map((entry) => (
                <a
                  key={entry.code}
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block px-4 py-4 hover:bg-zinc-900/60 transition-colors focus-visible:outline-none focus-visible:bg-zinc-900/80"
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                        {entry.code}
                      </span>
                      <span className="text-sm font-medium text-zinc-100 group-hover:text-veltous-accent transition-colors truncate">
                        {entry.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-veltous-border bg-veltous-bg text-zinc-300">
                        {entry.live && (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                          />
                        )}
                        {entry.status}
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-zinc-500 transition-[color,transform] duration-150 group-hover:text-zinc-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-1">
                    {entry.summary}
                  </p>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {entry.domain}
                  </span>
                </a>
              ))}
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
