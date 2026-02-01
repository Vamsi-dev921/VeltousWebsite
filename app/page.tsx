import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Smartphone } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-veltous-border/80 bg-veltous-bg/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          <span className="font-bold text-lg sm:text-xl tracking-logo text-zinc-100 uppercase">
            Veltous
          </span>
          <a
            href="mailto:hello@veltous.com"
            className="text-sm text-veltous-muted hover:text-veltous-accent transition-colors"
          >
            Contact
          </a>
        </div>
      </header>

      <Hero />

      <Features />

      <section className="px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-100 mb-2">
            Current Projects
          </h2>
          <p className="text-zinc-500 mb-8 sm:mb-10">
            What we&apos;re shipping next.
          </p>
          <a
            href="https://scorekeeper.veltous.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg border border-veltous-border bg-veltous-surface p-6 sm:p-8 max-w-xl hover:border-zinc-600/50 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-veltous-accent/10 text-veltous-accent">
                <Smartphone className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">
                Veltous Scorekeeper
              </h3>
            </div>
            <p className="text-zinc-500 text-sm sm:text-base">
              A universal scoring engine for competitive gaming. Coming to iOS.
            </p>
          </a>
        </div>
      </section>

      <footer className="border-t border-veltous-border mt-16 sm:mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="text-sm text-zinc-500">
              © 2026 Veltous LLC
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-500 hover:text-veltous-accent transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-500 hover:text-veltous-accent transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:hello@veltous.com"
                className="text-sm text-zinc-500 hover:text-veltous-accent transition-colors"
              >
                hello@veltous.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
