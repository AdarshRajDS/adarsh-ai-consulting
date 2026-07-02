import { WorkflowDiagram } from "./WorkflowDiagram";

const trustIndicators = [
  "Applied AI Engineer & Data Scientist",
  "MSc AI & Data Science",
  "LLM systems, RAG, data pipelines, explainability",
  "Industrial AI and enterprise automation experience",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-in">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-800/40 px-4 py-1.5 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Practical AI consulting for organizations
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Turn AI ambition into{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                production-ready systems.
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-300">
              I help organizations assess AI maturity, prepare their data, design
              adoption roadmaps, and implement practical AI workflows — from RAG
              systems and automation agents to explainable, traceable,
              business-ready AI solutions.
            </p>

            <div className="mb-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#assessment"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 text-base font-medium text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/40"
              >
                Get an AI Maturity Assessment
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-slate-800/50 px-8 py-3.5 text-base font-medium text-white transition-all hover:border-slate-500 hover:bg-slate-800"
              >
                Book a Consultation
              </a>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {trustIndicators.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-slate-400"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in-delay flex justify-center lg:justify-end">
            <WorkflowDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
