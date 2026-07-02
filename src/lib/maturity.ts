export const MATURITY_QUESTIONS = [
  {
    id: "data_quality",
    label: "Our data is clean, accessible, and well-documented.",
  },
  {
    id: "use_cases",
    label: "We have clear business use cases for AI.",
  },
  {
    id: "team_understanding",
    label: "Our teams understand how AI can support their work.",
  },
  {
    id: "knowledge_sources",
    label: "We have internal knowledge sources that could power AI assistants.",
  },
  {
    id: "governance",
    label: "We have governance, privacy, or compliance processes for AI.",
  },
  {
    id: "evaluation",
    label: "We can evaluate whether an AI system is accurate and useful.",
  },
  {
    id: "infrastructure",
    label:
      "We have technical infrastructure for APIs, data pipelines, or automation.",
  },
  {
    id: "leadership",
    label: "Leadership is ready to support AI adoption.",
  },
  {
    id: "ownership",
    label: "We have employees who can own AI initiatives internally.",
  },
  {
    id: "automation_targets",
    label: "We know which workflows are repetitive and worth automating.",
  },
] as const;

export type MaturityAnswers = Record<
  (typeof MATURITY_QUESTIONS)[number]["id"],
  number
>;

export function calculateMaturityScore(answers: MaturityAnswers): number {
  const values = Object.values(answers);
  if (values.length === 0) return 0;
  const average =
    values.reduce((sum, value) => sum + value, 0) / values.length;
  return Math.round(average * 20);
}

export function getMaturityStage(score: number): string {
  if (score <= 20) return "Exploration stage";
  if (score <= 40) return "Foundation stage";
  if (score <= 60) return "Pilot-ready stage";
  if (score <= 80) return "Implementation-ready stage";
  return "Scaling stage";
}

export function getMaturityStageDescription(score: number): string {
  if (score <= 20) {
    return "Your organization is in early exploration. Focus on use-case discovery, data assessment, and building internal AI literacy.";
  }
  if (score <= 40) {
    return "Foundations are forming, but gaps remain in data, governance, or team readiness. A structured roadmap can accelerate progress.";
  }
  if (score <= 60) {
    return "You are pilot-ready. Prioritize high-value use cases with clear evaluation criteria and adoption plans.";
  }
  if (score <= 80) {
    return "Strong readiness for implementation. Focus on production workflows, observability, and measurable business outcomes.";
  }
  return "You are positioned to scale AI across teams. Emphasize governance, evaluation, and repeatable delivery patterns.";
}
