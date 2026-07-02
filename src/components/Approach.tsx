const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand business goals, workflows, data sources, and AI readiness.",
  },
  {
    number: "02",
    title: "Prioritize",
    description:
      "Identify high-value, low-risk AI use cases with measurable outcomes.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Create practical AI workflows, RAG systems, automation agents, dashboards, or data pipelines.",
  },
  {
    number: "04",
    title: "Adopt & Measure",
    description:
      "Train users, evaluate outputs, add observability, and improve based on feedback.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            A practical path from assessment to implementation.
          </h2>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-blue-500/50 via-violet-500/30 to-transparent lg:left-1/2 lg:block" />

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`relative flex gap-6 ${i % 2 === 1 ? "lg:mt-16" : ""}`}
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-slate-700/50 bg-gradient-to-br from-blue-600/20 to-violet-600/10 text-lg font-bold text-blue-400">
                  {step.number}
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
