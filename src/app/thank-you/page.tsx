import Link from "next/link";
import { Suspense } from "react";
import { MaturityScore } from "@/components/MaturityScore";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

interface ThankYouContentProps {
  searchParams: Promise<{
    score?: string;
    stage?: string;
    call?: string;
    type?: string;
  }>;
}

async function ThankYouContent({ searchParams }: ThankYouContentProps) {
  const params = await searchParams;
  const score = parseInt(params.score ?? "0", 10);
  const stage = params.stage ?? "";
  const requestedCall = params.call === "yes";
  const isConsultation = params.type === "consultation";

  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center lg:px-8">
      <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
        <svg
          className="h-8 w-8 text-emerald-400"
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
      </div>

      <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
        {isConsultation
          ? "Your consultation request has been received."
          : "Thanks, your AI maturity assessment has been received."}
      </h1>

      <p className="mb-6 text-lg text-slate-300">
        You will receive a personalized summary by email.
      </p>

      {requestedCall && (
        <p className="mb-8 text-slate-400">
          We will send a Google Meet invite for your selected time, subject to
          availability.
        </p>
      )}

      {score > 0 && stage && (
        <div className="mb-10">
          <MaturityScore score={score} stage={stage} />
        </div>
      )}

      <div className="rounded-xl border border-slate-700/50 bg-slate-800/20 p-6 text-left">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-slate-400">
          What happens next
        </h2>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-blue-400">1.</span>
            Your responses are reviewed to prepare a personalized summary.
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-400">2.</span>
            You will receive an email with your AI maturity insights.
          </li>
          {requestedCall && (
            <li className="flex items-start gap-2">
              <span className="text-blue-400">3.</span>
              A consultation call will be scheduled at your preferred time.
            </li>
          )}
        </ul>
      </div>

      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 font-medium text-white"
        >
          Back to Home
        </Link>
        <a
          href="https://applied-ai-portfolio-five.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-slate-600 px-8 py-3.5 font-medium text-white hover:border-slate-500"
        >
          View Portfolio
        </a>
      </div>
    </div>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{
    score?: string;
    stage?: string;
    call?: string;
    type?: string;
  }>;
}) {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center text-slate-400">
              Loading...
            </div>
          }
        >
          <ThankYouContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
