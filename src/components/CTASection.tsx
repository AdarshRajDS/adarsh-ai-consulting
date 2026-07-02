interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  title = "Start with clarity, not guesswork.",
  subtitle = "Understand your AI readiness before investing in pilots or production systems.",
  primaryLabel = "Get an AI Maturity Assessment",
  primaryHref = "#assessment",
  secondaryLabel = "Book a Consultation",
  secondaryHref = "#contact",
}: CTASectionProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-700/50 bg-gradient-to-br from-blue-900/30 via-slate-900 to-violet-900/30 px-8 py-16 text-center sm:px-16">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-slate-300">
              {subtitle}
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={primaryHref}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-medium text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
              >
                {primaryLabel}
              </a>
              <a
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-800/50 px-8 py-3.5 font-medium text-white transition-all hover:border-slate-500"
              >
                {secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
