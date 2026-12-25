import { ArrowUpRight } from "lucide-react";

const directory = [
  {
    name: "Chitty Manager",
    url: "https://chitty.veltous.com/",
    host: "chitty.veltous.com",
    note: "Shared ledger and payout tracking for rotating savings groups",
    tag: "Live",
  },
  {
    name: "Payout Calculator",
    url: "https://chitty.veltous.com/calculator",
    host: "chitty.veltous.com/calculator",
    note: "Model chit payouts, commissions, and monthly dues with no signup",
    tag: "Free tool",
  },
  {
    name: "AI Inference Engineering",
    url: "https://learn.veltous.com/",
    host: "learn.veltous.com",
    note: "29 interactive lessons and simulators on how LLMs run in production",
    tag: "Live",
  },
  {
    name: "Veltous Scorekeeper",
    url: "https://scorekeeper.veltous.com/",
    host: "scorekeeper.veltous.com",
    note: "Clean single-hand score tracker for card, board, and tabletop games",
    tag: "Coming to iOS",
  },
];

export default function Hero() {
  return (
    <section className="px-5 sm:px-8 pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-paper-border">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-ink-soft mb-5">
            Veltous LLC · Software Studio
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-ink leading-[1.08] mb-6">
            We build tools people actually want to use.
          </h1>

          <p className="text-lg sm:text-xl text-ink-muted leading-relaxed mb-8">
            Simple, dependable software made by humans, for humans. If you have
            ever used a spreadsheet or an app and thought &ldquo;this should be
            easier,&rdquo; we probably built a fix for it.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://chitty.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-ink hover:bg-zinc-800 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              Open Chitty Manager
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
            <a
              href="https://learn.veltous.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-ink bg-paper-card border border-paper-border hover:border-ink-soft rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              Read AI Inference Guide
              <ArrowUpRight className="w-4 h-4 text-ink-soft" strokeWidth={1.75} />
            </a>
            <a
              href="#work"
              className="text-sm font-medium text-ink-muted hover:text-ink underline underline-offset-4 decoration-paper-border hover:decoration-ink px-1 py-2 transition-colors"
            >
              See all projects
            </a>
          </div>
        </div>

        <aside
          aria-label="What is live on Veltous"
          className="mt-14 sm:mt-16 border-t border-paper-border pt-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {directory.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-semibold text-ink group-hover:text-cobalt transition-colors">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-ink-soft shrink-0">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-ink-muted leading-relaxed mb-1.5">
                  {item.note}
                </p>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-soft group-hover:text-ink transition-colors">
                  {item.host}
                  <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} />
                </span>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
