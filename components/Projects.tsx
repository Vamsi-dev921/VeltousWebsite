import { ArrowUpRight } from "lucide-react";

const works = [
  {
    index: "01",
    name: "Chitty Manager",
    status: "Live web & mobile app",
    domain: "chitty.veltous.com",
    summary:
      "People organize chit funds and rotating savings circles across families and neighborhoods using WhatsApp chats, notebooks, and fragile spreadsheets. Chitty Manager puts the group on one shared ledger. Organizers collect monthly dues, run lucky draws or reverse auctions, check member passbooks, and reconcile inflows against payouts down to the cent.",
    links: [
      { label: "Open Chitty Manager", href: "https://chitty.veltous.com/", primary: true },
      { label: "Payout Calculator", href: "https://chitty.veltous.com/calculator", primary: false },
    ],
  },
  {
    index: "02",
    name: "AI Inference Engineering",
    status: "Interactive web guide",
    domain: "learn.veltous.com",
    summary:
      "Most explanations of how language models serve real traffic hide behind equations or vague analogies. This course walks through 29 production topics across four difficulty levels and nine bonus deep dives, covering tokens, weight memory, KV cache, quantization, continuous batching, PagedAttention, and speculative decoding. Each topic includes an interactive simulator and wraps up with a 20-question quiz.",
    links: [
      { label: "Read the Guide", href: "https://learn.veltous.com/", primary: true },
    ],
  },
  {
    index: "03",
    name: "Veltous Scorekeeper",
    status: "Coming to iOS",
    domain: "scorekeeper.veltous.com",
    summary:
      "Most game scorekeeping apps ask you to create an account, dismiss ads, or click through three screens between rounds. Veltous Scorekeeper keeps card, board, and casual tournament scoring fast on one thumb so you spend your time playing rather than managing an app.",
    links: [
      { label: "Preview Scorekeeper", href: "https://scorekeeper.veltous.com/", primary: false },
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      className="px-5 sm:px-8 py-16 sm:py-24 border-b border-paper-border scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink mb-3">
            What we have shipped
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            Three small, focused products built to solve specific problems without
            extra clutter.
          </p>
        </div>

        <div className="border-t border-paper-border divide-y divide-paper-border">
          {works.map((work) => (
            <article
              key={work.name}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2.5 font-mono text-xs text-ink-soft mb-2">
                  <span>{work.index}</span>
                  <span>/</span>
                  <span>{work.status}</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-ink mb-1">
                  {work.name}
                </h3>
                <p className="font-mono text-xs text-ink-soft">{work.domain}</p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base text-ink-muted leading-relaxed mb-6">
                  {work.summary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        link.primary
                          ? "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-cobalt hover:bg-cobalt-hover rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                          : "inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-ink bg-paper-card border border-paper-border hover:border-ink-soft rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                      }
                    >
                      {link.label}
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
