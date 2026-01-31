"use client";

import { motion } from "framer-motion";
import { Server, Shield, Sprout } from "lucide-react";

const pillars = [
  {
    icon: Server,
    title: "Digital Infrastructure",
    description: "Scalable web and mobile ecosystems.",
  },
  {
    icon: Shield,
    title: "System Security",
    description: "IAM and Identity-first architecture.",
  },
  {
    icon: Sprout,
    title: "Future Industry",
    description: "Sustainable processing and automation.",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 * i },
  }),
};

const card = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Features() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl font-semibold text-zinc-100 mb-2"
        >
          The Mission
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-zinc-500 mb-10 sm:mb-12"
        >
          Core pillars of what we build.
        </motion.p>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {pillars.map(({ icon: Icon, title, description }) => (
            <motion.article
              key={title}
              variants={card}
              className="rounded-lg border border-veltous-border bg-veltous-surface p-6 sm:p-8 transition-colors hover:border-zinc-600/50"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-veltous-accent/10 text-veltous-accent mb-4">
                <Icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                {title}
              </h3>
              <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
                {description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
