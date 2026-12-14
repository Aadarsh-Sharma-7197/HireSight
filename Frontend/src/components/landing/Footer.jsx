import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';

const navLinks = [
  { label: 'Features', href: '/features' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
  { label: 'Sign In', href: '/login' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0c] text-white border-t border-white/[0.07] pt-16 pb-14">
      <div className="section-container flex flex-col items-center space-y-10">
        {/* Centered Pill Navbar */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-6 px-5 py-2.5 rounded-full bg-[#141417] border border-white/[0.08]">
          <Link to="/" className="inline-flex items-center gap-2 pr-3 sm:border-r sm:border-white/10">
            <Zap className="w-4 h-4 text-brand" aria-hidden="true" />
            <span className="text-sm font-bold font-heading text-white" translate="no">HireSight</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-xs font-medium text-white/60 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Giant Rounded CTA Pill Banner */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="w-full max-w-3xl"
        >
          <Link
            to="/register"
            className="w-full flex items-center justify-between px-8 sm:px-14 py-9 sm:py-12 rounded-3xl bg-[#141417] border border-white/[0.08] hover:border-brand/50 transition-all group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#fde047] shadow-[0_0_12px_#fde047]" aria-hidden="true" />
            <span
              className="font-heading font-bold text-white group-hover:text-[#fde047] transition-colors"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
            >
              Get started free
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#fde047] shadow-[0_0_12px_#fde047]" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Social Squircles & Copyright */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl bg-[#141417] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:border-white/25 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="w-10 h-10 rounded-xl bg-[#141417] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:border-white/25 transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl bg-[#141417] border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:border-white/25 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[11px] text-white/35 font-medium">
            &copy; {new Date().getFullYear()} HireSight. Campus Placement Intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
}
