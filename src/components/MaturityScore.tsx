import { getMaturityStageDescription } from "@/lib/maturity";
import { cn } from "@/lib/utils";

interface MaturityScoreProps {
  score: number;
  stage: string;
  className?: string;
}

export function MaturityScore({ score, stage, className }: MaturityScoreProps) {
  const description = getMaturityStageDescription(score);

  const getScoreColor = (s: number) => {
    if (s <= 20) return "from-slate-500 to-slate-400";
    if (s <= 40) return "from-blue-600 to-blue-400";
    if (s <= 60) return "from-violet-600 to-violet-400";
    if (s <= 80) return "from-indigo-600 to-indigo-400";
    return "from-emerald-600 to-emerald-400";
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-700/60 bg-slate-900/60 p-8 text-center",
        className,
      )}
    >
      <p className="mb-2 text-sm font-medium uppercase tracking-wider text-slate-400">
        Preliminary AI Maturity Score
      </p>
      <div className="relative mx-auto mb-4 h-32 w-32">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-800"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${(score / 100) * 264} 264`}
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className="text-blue-500" stopColor="currentColor" />
              <stop offset="100%" className="text-violet-500" stopColor="currentColor" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-white">{score}</span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <h3
        className={cn(
          "mb-3 bg-gradient-to-r bg-clip-text text-xl font-semibold text-transparent",
          getScoreColor(score),
        )}
      >
        {stage}
      </h3>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  );
}
