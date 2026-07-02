import { ServiceCard } from "./ServiceCard";

const services = [
  {
    title: "AI Maturity Assessment",
    description:
      "Evaluate your organization's current AI readiness across strategy, data, tools, people, governance, and implementation capability.",
    deliverables: [
      "AI maturity score",
      "Risk and opportunity map",
      "Use-case prioritization",
      "30/60/90-day roadmap",
    ],
    icon: "◎",
  },
  {
    title: "AI Enablement & Adoption",
    description:
      "Help teams understand where AI fits into their daily work and how to adopt it responsibly.",
    deliverables: [
      "Team workshops",
      "AI literacy sessions",
      "Role-specific adoption plans",
      "Prompting and workflow playbooks",
    ],
    icon: "◉",
  },
  {
    title: "Data Readiness & Interpretation",
    description:
      "Assess whether your data is usable, reliable, interpretable, and ready for analytics, automation, or AI systems.",
    deliverables: [
      "Data quality review",
      "Data pipeline recommendations",
      "KPI and reporting structure",
      "Interpretation and decision-support framework",
    ],
    icon: "◈",
  },
  {
    title: "LLM, RAG & Knowledge Systems",
    description:
      "Build grounded AI systems that use your internal documents, policies, reports, and knowledge sources.",
    deliverables: [
      "RAG architecture",
      "Vector search setup",
      "Source-grounded answers",
      "Evaluation and failure analysis",
    ],
    icon: "▣",
  },
  {
    title: "AI Workflow Automation",
    description:
      "Automate repetitive business workflows using AI agents, APIs, and integrations across your existing tools.",
    deliverables: [
      "Workflow mapping",
      "AI agent design",
      "API and tool integration",
      "Human approval and audit controls",
    ],
    icon: "◇",
  },
  {
    title: "Explainable & Responsible AI",
    description:
      "Add explainability, traceability, evaluation, and governance so AI systems can be trusted in real organizations.",
    deliverables: [
      "Model evaluation",
      "Explainability review",
      "Observability and logging",
      "Governance recommendations",
    ],
    icon: "▲",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI consulting services for practical transformation.
          </h2>
          <p className="text-lg text-slate-400">
            From assessment to implementation — focused on measurable outcomes,
            not hype.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
