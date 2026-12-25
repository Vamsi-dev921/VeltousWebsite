"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calculator, Check, Cpu, Smartphone, Wallet } from "lucide-react";

const chittyHighlights = [
  "Double-entry ledger verification for every circle cycle",
  "Clear member passbooks, draw schedules, and arrears tracking",
  "Public chit payout and monthly dividend schedule calculator",
];

const aiInferenceHighlights = [
  "29 interactive lessons across 4 levels + 9 bonus deep-dives",
  "Playable simulators for KV cache, batching, and paged attention",
  "End-to-end prompt lifecycle diagram & 20-point self-score quiz",
];

const scorekeeperHighlights = [
  "Configurable rulesets for card, board, and tournament play",
  "Single-handed iOS ergonomics with zero mid-match clutter",
  "Local-first match history with instant rematch setup",
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-veltous-border scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
              02 / Current Projects
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              Products &amp; Software
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Focused applications designed for precision financial coordination and
            everyday reliability.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Chitty Manager */}
          <article className="flex flex-col justify-between rounded-lg border border-veltous-border bg-veltous-surface p-6 sm:p-8 hover:border-zinc-700 transition-[border-color,box-shadow,transform] duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-lg motion-safe:hover:shadow-black/30">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-md border border-veltous-border bg-veltous-bg text-veltous-accent">
                    <Wallet className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-100">
                      Chitty Manager
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      chitty.veltous.com
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  />
                  Live · Web &amp; PWA
                </span>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                A transparent rotating savings and chit fund ledger built for group
                organizers and participants. Track contributions, pot payouts,
                commissions, and settlements in one auditable place.
              </p>

              <ul className="space-y-2.5 mb-8">
                {chittyHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-zinc-400"
                  >
                    <Check
                      className="w-4 h-4 text-veltous-accent shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-veltous-border flex flex-wrap items-center gap-3">
              <a
                href="https://chitty.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-veltous-accent hover:bg-veltous-accent-hover rounded-md transition-[background-color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent"
              >
                Open Chitty Manager
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
              <a
                href="https://chitty.veltous.com/calculator"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-200 bg-veltous-bg border border-veltous-border hover:border-zinc-600 hover:text-white rounded-md transition-[background-color,border-color,color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent"
              >
                <Calculator className="w-4 h-4 text-zinc-400" strokeWidth={1.75} />
                Payout Calculator
              </a>
            </div>
          </article>

          {/* AI Inference Engineering */}
          <article className="flex flex-col justify-between rounded-lg border border-veltous-border bg-veltous-surface p-6 sm:p-8 hover:border-zinc-700 transition-[border-color,box-shadow,transform] duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-lg motion-safe:hover:shadow-black/30">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-md border border-veltous-border bg-veltous-bg text-veltous-accent">
                    <Cpu className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-100">
                      AI Inference Engineering
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      learn.veltous.com
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                  />
                  Live · Interactive
                </span>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                A hands-on visual guide to how LLMs and AI models run in
                production — from tokens and KV cache memory to continuous
                batching, quantization, and speculative decoding.
              </p>

              <ul className="space-y-2.5 mb-8">
                {aiInferenceHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-zinc-400"
                  >
                    <Check
                      className="w-4 h-4 text-veltous-accent shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-veltous-border flex flex-wrap items-center gap-3">
              <a
                href="https://learn.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-veltous-accent hover:bg-veltous-accent-hover rounded-md transition-[background-color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent"
              >
                Explore Guide
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </article>

          {/* Veltous Scorekeeper */}
          <article className="flex flex-col justify-between rounded-lg border border-veltous-border bg-veltous-surface p-6 sm:p-8 hover:border-zinc-700 transition-[border-color,box-shadow,transform] duration-150 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-lg motion-safe:hover:shadow-black/30">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-md border border-veltous-border bg-veltous-bg text-veltous-accent">
                    <Smartphone className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-zinc-100">
                      Veltous Scorekeeper
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      scorekeeper.veltous.com
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border border-veltous-border bg-veltous-bg text-zinc-400">
                  Coming to iOS
                </span>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                A universal scoring engine engineered for competitive gaming. Built
                to handle diverse point structures cleanly without forcing accounts
                or noisy social feeds.
              </p>

              <ul className="space-y-2.5 mb-8">
                {scorekeeperHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-zinc-400"
                  >
                    <Check
                      className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-veltous-border flex flex-wrap items-center gap-3">
              <a
                href="https://scorekeeper.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-200 bg-veltous-bg border border-veltous-border hover:border-zinc-600 hover:text-white rounded-md transition-[background-color,border-color,color,transform] duration-150 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent"
              >
                Visit Scorekeeper
                <ArrowUpRight
                  className="w-4 h-4 text-zinc-400 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
