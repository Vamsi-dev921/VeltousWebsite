"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
  }),
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20">
      <motion.div
        className="max-w-4xl mx-auto w-full text-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={item}
          className="text-veltous-muted text-sm sm:text-base tracking-wide uppercase mb-4 sm:mb-6"
        >
          Veltous LLC
        </motion.p>
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-100 mb-4 sm:mb-6"
        >
          Building the Imperishable.
        </motion.h1>
        <motion.p
          variants={item}
          className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
        >
          From robust software architecture to future industrial foundations. We
          build systems that last.
        </motion.p>
        <motion.div variants={item}>
          <a
            href="mailto:hello@veltous.com"
            className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 text-sm font-medium tracking-wide text-white bg-veltous-accent hover:bg-veltous-accent-hover rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-veltous-accent focus:ring-offset-2 focus:ring-offset-veltous-bg"
          >
            Get in Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
