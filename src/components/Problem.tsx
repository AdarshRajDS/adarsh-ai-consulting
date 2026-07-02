const painPoints = [
  "No clear AI roadmap",
  "Weak data readiness",
  "Scattered internal knowledge",
  "Manual workflows that could be automated",
  "Teams unsure how to adopt AI safely",
  "No explainability or evaluation process",
  "AI pilots without measurable business outcomes",
];

export function Problem() {
  return (
    <section className="border-y border-slate-800/60 bg-slate-900/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Most AI initiatives fail before implementation.
          </h2>
          <p className="text-lg leading-relaxed text-slate-300">
            Many organizations know they should use AI, but struggle with unclear
            use cases, messy data, disconnected tools, governance concerns, low
            adoption, and lack of measurable ROI. The result is often a set of
            pilots that never become reliable systems.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {painPoints.map((point) => (
            <div
              key={point}
              className="flex items-start gap-3 rounded-2xl border border-slate-700/40 bg-slate-800/20 p-5 transition-colors hover:border-red-500/20 hover:bg-slate-800/40"
            >
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-xs text-red-400">
                !
              </span>
              <p className="text-sm leading-relaxed text-slate-300">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
