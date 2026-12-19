"use client";

import { motion } from "framer-motion";
import { Server, Shield, Sprout } from "lucide-react";

const pillars = [
  {
    index: "01",
    icon: Server,
    title: "Digital Infrastructure",
    description:
      "Scalable web and mobile software structured for predictable behavior, clear state ownership, and clean longevity.",
  },
  {
    index: "02",
    icon: Shield,
    title: "System Security",
    description:
      "Identity-first IAM boundaries, server-enforced database rules, and tamper-evident audit logs built in from day one.",
  },
  {
    index: "03",
    icon: Sprout,
    title: "Future Industry",
    description:
      "Durable automation and operational tooling that replace fragile spreadsheets and manual coordination.",
  },
];

export default function Features() {
  return (
    <section
      id="mission"
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-veltous-border scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
              01 / The Mission
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
              Foundations First
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Core disciplines behind every product and platform we ship.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-3 border border-veltous-border bg-veltous-surface rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x divide-veltous-border"
        >
          {pillars.map(({ index, icon: Icon, title, description }) => (
            <article
              key={title}
              className="p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:bg-zinc-900/40"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center justify-center w-10 h-10 rounded-md border border-veltous-border bg-veltous-bg text-veltous-accent">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-xs text-zinc-500">{index}</span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-100 mb-2.5">
                  {title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
