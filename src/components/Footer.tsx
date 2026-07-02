import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#070D19] py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="mb-2 text-lg font-semibold text-white">Adarsh Raj</p>
            <p className="mb-4 text-sm text-slate-400">
              Applied AI Engineer & Data Scientist
            </p>
            <p className="max-w-md text-sm leading-relaxed text-slate-500">
              Practical AI enablement, maturity assessment, and implementation for
              organizations that want measurable outcomes — not hype.
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium text-white">Connect</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://applied-ai-portfolio-five.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/adarsh-raj-ds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/AdarshRajDS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium text-white">Legal</p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/impressum"
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  Impressum
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Adarsh Raj. All rights reserved.</p>
          <p className="mt-2">
            This site uses essential cookies for functionality. Analytics cookies
            may be used with your consent.
          </p>
        </div>
      </div>
    </footer>
  );
}
