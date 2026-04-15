import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Github, Twitter, Linkedin } from 'lucide-react';

const footerLinks = {
  Intelligence: [
    { label: 'System Features', href: '/features' },
    { label: 'Evaluation Protocols', href: '/how-it-works' },
    { label: 'Institutional About', href: '/about' },
  ],
  'Student Flow': [
    { label: 'Career DNA Report', href: '/register' },
    { label: 'Technical Dossier', href: '/register' },
    { label: 'Simulation Hub', href: '/register' },
  ],
  Governance: [
    { label: 'Help Terminal', href: '#' },
    { label: 'Privacy Standards', href: '#' },
    { label: 'Institutional Terms', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface-muted border-t border-border pt-20 pb-10">
      <div className="max-w-[85rem] mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand & Mission */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 bg-text rounded-xl flex items-center justify-center shadow-lg shadow-text/10">
                <Zap className="w-5 h-5 text-brand" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-text font-heading leading-tight" translate="no">HireSight</span>
                <span className="text-[9px] font-bold text-brand uppercase tracking-widest leading-none">Neural Engine</span>
              </div>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed max-w-sm font-medium">
              Autonomous campus placement intelligence. Identifying career DNA, verifying industrial depth, and bridging the institutional talent gap.
            </p>
            <div className="flex items-center gap-4 pt-2">
                <a href="#" className="p-2.5 rounded-xl bg-white border border-border text-text-dim hover:text-brand hover:border-brand transition-all">
                    <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white border border-border text-text-dim hover:text-brand hover:border-brand transition-all">
                    <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white border border-border text-text-dim hover:text-brand hover:border-brand transition-all">
                    <Github className="w-4 h-4" />
                </a>
            </div>
          </div>

          {/* Dynamic Link Architecture */}
          <div className="sm:col-span-2 lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title} className="space-y-6">
                <h4 className="text-[10px] font-bold text-text uppercase tracking-[0.2em]">
                  {title}
                </h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm font-medium text-text-muted hover:text-brand transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* System Integrity & Bottom Bar */}
        <div className="pt-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
            <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest">
              &copy; {new Date().getFullYear()} HireSight. Institutional Ready.
            </p>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand/5 border border-brand/5">
                <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                <span className="text-[9px] font-bold text-brand uppercase tracking-widest">Cryptographic Audit trail active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
             <span className="text-[10px] font-bold text-text-dim/40 uppercase tracking-widest">System Status: Optimal</span>
             <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest">Uptime: 99.9%</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
