const studioNotes = [
  {
    title: "Show the math",
    detail:
      "In Chitty Manager, inflows, foreman fees, payout offsets, and escrow balance must foot to zero before a cycle can lock. In AI Inference Engineering, weight sizing and token latency calculations use real arithmetic rather than vague approximations.",
  },
  {
    title: "Make accounts optional first",
    detail:
      "You can model a savings circle in the Chitty payout calculator, read every inference lesson, or finish the 20-point quiz in your browser without creating an account.",
  },
  {
    title: "Fix the annoying details",
    detail:
      "Most of our engineering time goes into the parts people notice when they break: iPhone safe-area padding on installed web apps, duplicate payment checks, legible tables on a 390px phone screen, and database rules enforced on the server.",
  },
];

export default function StudioNotes() {
  return (
    <section
      id="about"
      className="px-5 sm:px-8 py-16 sm:py-24 border-b border-paper-border scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink mb-3">
            How we work
          </h2>
          <p className="text-base text-ink-muted leading-relaxed">
            Three habits behind the products above.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-8">
          {studioNotes.map((note) => (
            <div
              key={note.title}
              className="border-t border-paper-border pt-6 first:border-t-0 first:pt-0"
            >
              <h3 className="text-base font-semibold text-ink mb-2">
                {note.title}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {note.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
