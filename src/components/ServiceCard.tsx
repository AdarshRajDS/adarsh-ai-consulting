interface ServiceCardProps {
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export function ServiceCard({
  title,
  description,
  deliverables,
  icon,
}: ServiceCardProps) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-slate-700/50 bg-slate-800/20 p-6 transition-all hover:border-blue-500/30 hover:bg-slate-800/40 hover:shadow-lg hover:shadow-blue-500/5">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-xl text-blue-400">
        {icon}
      </div>
      <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
      <p className="mb-5 flex-grow text-sm leading-relaxed text-slate-400">
        {description}
      </p>
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
          Deliverables
        </p>
        <ul className="space-y-1.5">
          {deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-slate-300"
            >
              <svg
                className="mt-1 h-3 w-3 shrink-0 text-blue-400"
                fill="currentColor"
                viewBox="0 0 8 8"
              >
                <circle cx="4" cy="4" r="3" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
