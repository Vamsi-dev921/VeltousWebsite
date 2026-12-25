import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import StudioNotes from "@/components/StudioNotes";
import { Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-paper-border bg-paper/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-ink hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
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
              <rect x="8.5" y="3" width="3" height="3" fill="#1d4ed8" />
            </svg>
            <span className="font-semibold text-base tracking-tight">
              Veltous
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-4 sm:gap-6 text-sm"
          >
            <a
              href="#work"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              Work
            </a>
            <a
              href="#about"
              className="hidden sm:inline text-ink-muted hover:text-ink transition-colors"
            >
              How we work
            </a>
            <a
              href="https://chitty.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline text-ink-muted hover:text-cobalt transition-colors"
            >
              Chitty Manager
            </a>
            <a
              href="https://learn.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline text-ink-muted hover:text-cobalt transition-colors"
            >
              AI Inference
            </a>
            <a
              href="mailto:hello@veltous.com"
              className="text-ink font-medium hover:text-cobalt transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <Projects />
        <StudioNotes />

        <section
          aria-labelledby="contact-heading"
          className="px-5 sm:px-8 py-16 sm:py-20"
        >
          <div className="max-w-5xl mx-auto rounded-lg border border-paper-border bg-paper-card p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2
                id="contact-heading"
                className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-ink mb-2"
              >
                Say hello.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted max-w-xl leading-relaxed">
                Questions, feedback, or bug reports go straight to a human. Reach
                out directly if something in Chitty Manager or our AI guide can
                work better for you.
              </p>
            </div>
            <a
              href="mailto:hello@veltous.com"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-cobalt hover:bg-cobalt-hover rounded-md transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-paper-card"
            >
              <Mail className="w-4 h-4" strokeWidth={1.75} />
              hello@veltous.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-paper-border">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3 text-sm text-ink-soft">
            <span className="font-medium text-ink">Veltous LLC</span>
            <span>·</span>
            <span>© 2026 Veltous LLC</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a
              href="https://chitty.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-cobalt transition-colors"
            >
              Chitty Manager
            </a>
            <a
              href="https://chitty.veltous.com/calculator"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-cobalt transition-colors"
            >
              Payout Calculator
            </a>
            <a
              href="https://learn.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-cobalt transition-colors"
            >
              AI Inference
            </a>
            <a
              href="https://scorekeeper.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-cobalt transition-colors"
            >
              Scorekeeper
            </a>
            <a
              href="https://github.com/Vamsi-dev921"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-cobalt transition-colors"
            >
              GitHub
            </a>
            <a
              href="mailto:hello@veltous.com"
              className="text-ink-muted hover:text-cobalt transition-colors"
            >
              hello@veltous.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
