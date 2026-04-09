import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="about" className="relative bg-surface-dark text-gray-400 pt-16 pb-10 overflow-hidden">
      {/* Subtle gradient overlay at top */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-800 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse,_rgba(13,147,115,0.06)_0%,_transparent_70%)]" />

      <div className="relative max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary-600 rounded-[var(--radius-md)] flex items-center justify-center">
                <span className="text-white font-bold text-sm font-[family-name:var(--font-display)]">
                  H
                </span>
              </div>
              <span className="text-lg font-bold text-white font-[family-name:var(--font-display)] tracking-tight">
                HireSight
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-gray-400">
              AI-powered campus placement intelligence that bridges students,
              colleges, and companies.
            </p>
          </div>

          {/* For Students */}
          <div>
            <h4 className="label-caps text-white mb-4 tracking-widest" style={{ fontSize: '0.6875rem' }}>
              For Students
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/career-dna"
                  className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform"
                >
                  Career DNA Report
                </Link>
              </li>
              <li>
                <Link
                  to="/skills"
                  className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform"
                >
                  Skill Verification
                </Link>
              </li>
              <li>
                <Link
                  to="/mock-interview"
                  className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform"
                >
                  Mock Interview
                </Link>
              </li>
            </ul>
          </div>

          {/* For Colleges */}
          <div>
            <h4 className="label-caps text-white mb-4 tracking-widest" style={{ fontSize: '0.6875rem' }}>
              For Colleges
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform">
                  Batch Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform">
                  Company Pitch Report
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform">
                  Feedback Loop
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="label-caps text-white mb-4 tracking-widest" style={{ fontSize: '0.6875rem' }}>
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-accent transition-colors duration-[var(--duration-base)] hover:translate-x-0.5 inline-block transition-transform">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} HireSight. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 italic">
            Built to fix the placement crisis before it happens.
          </p>
        </div>
      </div>
    </footer>
  );
}
