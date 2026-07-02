import { AssessmentForm } from "./AssessmentForm";

export function AssessmentSection() {
  return (
    <section id="assessment" className="border-y border-slate-800/60 bg-slate-900/30 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Find out how ready your organization is for AI.
          </h2>
          <p className="text-lg text-slate-400">
            Answer a few questions and receive a personalized AI maturity summary.
            If there is a fit, you can request a consultation call directly after
            submitting.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/20 p-6 sm:p-10">
          <AssessmentForm />
        </div>
      </div>
    </section>
  );
}
