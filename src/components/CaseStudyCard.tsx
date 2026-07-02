interface CaseStudyCardProps {
  title: string;
  description: string;
  tags: string[];
}

export function CaseStudyCard({ title, description, tags }: CaseStudyCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-700/50 bg-slate-800/20 p-6 transition-all hover:border-blue-500/30 hover:bg-slate-800/40">
      <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
      <p className="mb-5 flex-grow text-sm leading-relaxed text-slate-400">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-600/50 bg-slate-900/60 px-3 py-1 text-xs text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
