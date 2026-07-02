import { CaseStudyCard } from "./CaseStudyCard";

const caseStudies = [
  {
    title: "Industrial AI & Workflow Automation",
    description:
      "Applied AI workflows for industrial and supply-chain contexts, including custom GPT concepts, process automation, testing, observability, and traceability.",
    tags: ["Industrial AI", "Automation", "Observability", "GPT Workflows"],
  },
  {
    title: "Multimodal RAG AI Tutor",
    description:
      "An anatomy-focused AI tutor combining retrieval-augmented generation with visual/3D context, FastAPI services, vector search, evaluation, latency tracking, and failure analysis.",
    tags: ["RAG", "FastAPI", "Vector Search", "Evaluation"],
  },
  {
    title: "Data Engineering & BI Pipeline",
    description:
      "Medallion-style data pipeline using Databricks, Delta Lake, SQL, forecasting, and Power BI-style KPI layers for business reporting.",
    tags: ["Databricks", "Delta Lake", "Forecasting", "Power BI"],
  },
  {
    title: "University Knowledge Chatbot",
    description:
      "Grounded document-based chatbot using LangChain, ChromaDB, Streamlit, embeddings, and conversational retrieval.",
    tags: ["LangChain", "ChromaDB", "RAG", "Streamlit"],
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="border-y border-slate-800/60 bg-slate-900/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected work & proof points
          </h2>
          <p className="text-lg text-slate-400">
            Practical AI systems built with production discipline — from RAG and
            automation to data pipelines and evaluation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.title} {...study} />
          ))}
        </div>
      </div>
    </section>
  );
}
