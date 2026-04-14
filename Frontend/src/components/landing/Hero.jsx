import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  Dna,
  ArrowRight,
} from 'lucide-react';
import Button from '../ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28 bg-white">
      {/* Subtle background glow */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand/5 blur-[120px] rounded-full" />
      </div>

      <div className="section-container relative z-10 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-subtle border border-brand/10 text-xs font-medium text-brand"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            AI-Powered Placement Intelligence
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="font-heading font-bold text-text leading-[1.1] tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
          >
            Discover Your Career Path. <br />
            <span className="text-brand">Get Placed.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Map your strengths with Career DNA analysis, verify your skills with real challenges, and match with top companies through your college placement cell.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link to="/register">
              <Button size="lg" iconRight={ArrowRight} className="shadow-md shadow-brand/15">
                Get Started Free
              </Button>
            </Link>
            <Link to="/how-it-works">
              <Button variant="ghost" size="lg">
                How It Works
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl border border-border bg-surface-muted p-2 shadow-xl">
            <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden aspect-[16/10] flex">
              {/* Mock sidebar */}
              <div className="w-16 border-r border-border bg-surface-muted flex flex-col items-center py-6 gap-8" aria-hidden="true">
                <div className="w-7 h-7 rounded-lg bg-brand" />
                <div className="flex flex-col gap-4 opacity-20">
                  {[1, 2, 3, 4].map(i => <div key={i} className="w-7 h-7 rounded-lg bg-text" />)}
                </div>
              </div>
              {/* Mock content */}
              <div className="flex-1 p-8" aria-hidden="true">
                <div className="flex items-center justify-between mb-8">
                  <div className="space-y-2">
                    <div className="h-3 w-24 bg-surface-muted rounded" />
                    <div className="h-6 w-48 bg-surface-muted rounded" />
                  </div>
                  <div className="h-9 w-28 bg-surface-muted rounded-lg" />
                </div>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-24 rounded-xl bg-surface-muted border border-border" />
                  ))}
                </div>
                <div className="h-48 rounded-xl bg-text/5 border border-border" />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -left-8 bg-white rounded-xl shadow-lg p-3 border border-border flex items-center gap-3 hidden lg:flex"
          >
            <div className="w-9 h-9 rounded-lg bg-brand-subtle text-brand flex items-center justify-center">
              <Dna className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-text-dim">Career Match</p>
              <p className="text-sm font-semibold text-text">98% Fit</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 -right-10 bg-white rounded-xl shadow-lg p-3 border border-border flex items-center gap-3 hidden lg:flex"
          >
            <div className="w-9 h-9 rounded-lg bg-success-light text-success flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-text-dim">Skills</p>
              <p className="text-sm font-semibold text-text">Verified</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
