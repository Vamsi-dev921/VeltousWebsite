import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Projects from "@/components/Projects";
import Principles from "@/components/Principles";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-veltous-border/80 bg-veltous-bg/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-zinc-100 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent rounded-sm"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="w-4 h-4 shrink-0"
              fill="none"
            >
              <path
                d="M3 4L10 16L17 4"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <rect x="8.5" y="3" width="3" height="3" fill="#3b82f6" />
            </svg>
            <span className="font-bold text-base sm:text-lg tracking-logo uppercase">
              Veltous
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-5 sm:gap-7 text-sm"
          >
            <a
              href="#mission"
              className="hidden md:inline text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Mission
            </a>
            <a
              href="#projects"
              className="text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Projects
            </a>
            <a
              href="#principles"
              className="hidden md:inline text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Principles
            </a>
            <a
              href="https://chitty.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1 text-zinc-300 hover:text-veltous-accent transition-colors"
            >
              Chitty Manager
              <ArrowUpRight
                className="w-3.5 h-3.5 text-zinc-500 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
            <a
              href="https://learn.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1 text-zinc-300 hover:text-veltous-accent transition-colors"
            >
              AI Inference
              <ArrowUpRight
                className="w-3.5 h-3.5 text-zinc-500 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
            <a
              href="mailto:hello@veltous.com"
              className="text-zinc-200 hover:text-veltous-accent transition-colors font-medium"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <Features />
        <Projects />
        <Principles />

        <section
          aria-labelledby="contact-heading"
          className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
        >
          <Reveal>
            <div className="max-w-6xl mx-auto rounded-lg border border-veltous-border bg-veltous-surface p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
                  04 / Inquiries
                </p>
                <h2
                  id="contact-heading"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-2"
                >
                  We build tools people actually want to use.
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
                  Not another "AI-powered workflow optimizer." Just simple, reliable software — made by humans, for humans.
                  If you’ve ever said “this should be easier,” we’re here to fix it.
                </p>
              </div>
              <a
                href="mailto:hello@veltous.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-veltous-accent hover:bg-veltous-accent-hover rounded-md transition-[background-color,transform] duration-150 motion-safe:active:scale-[0.98] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veltous-accent focus-visible:ring-offset-2 focus-visible:ring-offset-veltous-surface"
              >
                <Mail className="w-4 h-4" strokeWidth={1.75} />
                hello@veltous.com
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-veltous-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-300">
                Veltous LLC
              </span>
              <span className="text-zinc-600">·</span>
              <p className="text-sm text-zinc-500">© 2026 Veltous LLC</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a
                href="https://chitty.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-veltous-accent transition-colors"
              >
                Chitty Manager
              </a>
              <a
                href="https://chitty.veltous.com/calculator"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-veltous-accent transition-colors"
              >
                Chit Calculator
              </a>
              <a
                href="https://learn.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-veltous-accent transition-colors"
              >
                AI Inference
              </a>
              <a
                href="https://scorekeeper.veltous.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-veltous-accent transition-colors"
              >
                Scorekeeper
              </a>
              <a
                href="https://github.com/Vamsi-dev921"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-veltous-accent transition-colors"
              >
                GitHub
              </a>
              <a
                href="mailto:hello@veltous.com"
                className="text-zinc-400 hover:text-veltous-accent transition-colors"
              >
                hello@veltous.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}