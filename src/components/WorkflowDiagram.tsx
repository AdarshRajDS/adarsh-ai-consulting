export function WorkflowDiagram() {
  const steps = [
    { label: "Data", icon: "◈" },
    { label: "Assessment", icon: "◎" },
    { label: "Roadmap", icon: "◇" },
    { label: "Implementation", icon: "▣" },
    { label: "Adoption", icon: "◉" },
    { label: "Measurement", icon: "▲" },
  ];

  return (
    <div className="relative w-full max-w-lg">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-violet-500/5 to-transparent blur-2xl" />
      <div className="relative rounded-3xl border border-slate-700/50 bg-slate-900/40 p-8 backdrop-blur-sm">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            AI Transformation Workflow
          </span>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            Production-ready
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2 sm:gap-3">
              <div className="group flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-600/50 bg-slate-800/80 text-lg text-blue-400 transition-all group-hover:border-blue-500/50 group-hover:shadow-lg group-hover:shadow-blue-500/10">
                  {step.icon}
                </div>
                <span className="mt-2 text-[10px] font-medium text-slate-400 sm:text-xs">
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <svg
                  className="hidden h-4 w-4 text-slate-600 sm:block"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { label: "Maturity", value: "72%" },
            { label: "Data Ready", value: "85%" },
            { label: "Adoption", value: "68%" },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-700/40 bg-slate-800/30 p-3 text-center"
            >
              <p className="text-lg font-semibold text-white">{metric.value}</p>
              <p className="text-[10px] text-slate-400">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
