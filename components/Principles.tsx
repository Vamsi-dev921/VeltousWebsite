import Reveal from "@/components/Reveal";

const principles = [
  {
    code: "P-01",
    title: "Deterministic Logic",
    detail:
      "Financial ledgers, payout schedules, and scoring engines run on exact arithmetic rather than fragile client estimates.",
  },
  {
    code: "P-02",
    title: "Enforced Boundaries",
    detail:
      "Authentication, role permissions, and record mutations are verified at strict backend boundaries.",
  },
  {
    code: "P-03",
    title: "Platform Native Polish",
    detail:
      "Web apps and installed mobile PWAs respect safe areas, keyboard navigation, and clean responsiveness across viewports.",
  },
  {
    code: "P-04",
    title: "Clarity Over Noise",
    detail:
      "No dark patterns, bloated dashboards, or fleeting visual gimmicks—just legible interfaces that stay useful.",
  },
];

export default function Principles() {
  return (
    <section
      id="principles"
      className="px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-veltous-border scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
                03 / Engineering
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 mb-3">
                How We Build
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every system shipped under Veltous follows four straightforward
                standards of reliability and restraint.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-veltous-border divide-y divide-veltous-border">
              {principles.map((item) => (
                <div
                  key={item.code}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-xs text-zinc-500">
                    {item.code}
                  </span>
                  <h3 className="sm:col-span-4 text-sm sm:text-base font-medium text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-zinc-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}