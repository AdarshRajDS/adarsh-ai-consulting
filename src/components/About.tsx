const links = [
  {
    label: "Portfolio",
    href: "https://applied-ai-portfolio-five.vercel.app/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adarsh-raj-ds/",
  },
  {
    label: "GitHub",
    href: "https://github.com/AdarshRajDS",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built by an applied AI engineer who understands both systems and
              business constraints.
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-slate-300">
              Adarsh Raj is an Applied AI Engineer and Data Scientist focused on
              building useful, scalable, and explainable AI systems. His work spans
              LLM applications, RAG, data engineering, industrial analytics, ML
              evaluation, FastAPI services, and reproducible research. He helps
              organizations move beyond AI experiments toward practical workflows
              that people can trust and use.
            </p>
            <div className="flex flex-wrap gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800/50 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-blue-500/50 hover:bg-slate-800"
                >
                  {link.label}
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/20 p-8">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-2xl font-bold text-white">
              AR
            </div>
            <h3 className="mb-1 text-xl font-semibold text-white">Adarsh Raj</h3>
            <p className="mb-6 text-sm text-blue-400">
              Applied AI Engineer & Data Scientist
            </p>
            <ul className="space-y-3">
              {[
                "MSc AI & Data Science, Germany",
                "LLM systems, RAG, and vector search",
                "Industrial AI and supply-chain workflows",
                "Explainability, observability, and evaluation",
                "FastAPI, data pipelines, and BI analytics",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
