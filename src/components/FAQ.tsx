"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What is AI maturity?",
    answer:
      "AI maturity measures how ready your organization is to adopt, implement, and scale AI — across strategy, data, tools, people, governance, and technical capability. It helps identify gaps before investing in pilots or production systems.",
  },
  {
    question: "Do we need clean data before starting?",
    answer:
      "Not perfect data, but you need to understand your data landscape. A data readiness assessment identifies what is usable now, what needs improvement, and what can support near-term AI use cases. Many organizations start with targeted data cleanup alongside their first AI workflow.",
  },
  {
    question: "Can you help if we are only exploring AI?",
    answer:
      "Yes. The AI Maturity Assessment is designed for organizations at every stage — from early exploration to scaling production systems. Early-stage engagements focus on use-case discovery, literacy, and roadmap design.",
  },
  {
    question: "Do you build actual AI systems or only advise?",
    answer:
      "Both. I advise on strategy, maturity, and adoption — and I build practical systems including RAG pipelines, automation workflows, FastAPI services, data pipelines, evaluation frameworks, and dashboards.",
  },
  {
    question:
      "Can this work with Microsoft 365, SharePoint, Teams, Gmail, or HubSpot?",
    answer:
      "Yes. Most engagements integrate with existing enterprise tools. AI workflows can connect to Microsoft 365, SharePoint, Teams, Google Workspace, HubSpot, Salesforce, and other platforms through APIs and automation layers.",
  },
  {
    question: "How do you handle privacy and sensitive data?",
    answer:
      "Privacy and governance are built into the approach — from data handling reviews and access controls to explainability, logging, and compliance-aware architecture. Sensitive data stays within your infrastructure where required.",
  },
  {
    question: "What kind of organizations is this best for?",
    answer:
      "Mid-size to enterprise organizations that want practical AI implementation — especially teams in operations, supply chain, analytics, customer support, and knowledge management who need measurable outcomes, not just experiments.",
  },
  {
    question: "What happens after I submit the assessment?",
    answer:
      "You receive a personalized AI maturity summary based on your responses. If you requested a consultation, we will follow up to schedule a call at your preferred time. No HubSpot records or meeting invites are created directly by the website — those are handled separately after submission.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Frequently asked questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-xl border border-slate-700/50 bg-slate-800/20"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="pr-4 text-sm font-medium text-white sm:text-base">
                  {faq.question}
                </span>
                <svg
                  className={cn(
                    "h-5 w-5 shrink-0 text-slate-400 transition-transform",
                    openIndex === index && "rotate-180",
                  )}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="border-t border-slate-700/40 px-6 py-4">
                  <p className="text-sm leading-relaxed text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
