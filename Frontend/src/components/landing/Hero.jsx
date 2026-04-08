import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-44 lg:pb-32">
      {/* Atmospheric background */}
      <div className="absolute inset-0 -z-10">
        {/* Radial gradient mesh */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,_rgba(13,147,115,0.12)_0%,_transparent_70%)]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(42,179,128,0.08)_0%,_transparent_70%)]" />
        <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,_rgba(13,147,115,0.06)_0%,_transparent_70%)]" />
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, var(--color-accent) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-subtle border border-primary-200 mb-8">
                <div className="w-2 h-2 rounded-full bg-accent animate-[pulse_2s_ease-in-out_infinite]" />
                <span className="label-caps text-primary-700" style={{ fontSize: '0.6875rem' }}>
                  AI-Powered Placement Intelligence
                </span>
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-[family-name:var(--font-display)] font-bold text-text leading-[1.08] mb-6"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4.2rem)', letterSpacing: '-0.035em' }}
            >
              Discover Your{' '}
              <span className="gradient-text">Career Path</span>
              {' '}&amp; Prove Your Skills
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg text-text-light max-w-lg mb-10 leading-relaxed"
            >
              HireSight bridges the gap between students, colleges, and
              companies with verified skill data, AI-powered career guidance,
              and real placement intelligence.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link to="/register">
                <Button size="xl" iconRight={ArrowRight}>
                  Get Started Free
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="outline" size="xl" icon={Play}>
                  See How It Works
                </Button>
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex items-center gap-5"
            >
              <div className="flex -space-x-2.5">
                {['#0d9373', '#2ab380', '#5ec9a1', '#a1e1c7'].map((bg, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-[2.5px] border-bg flex items-center justify-center text-xs font-bold font-[family-name:var(--font-display)]"
                    style={{
                      backgroundColor: bg,
                      color: i < 2 ? '#fff' : '#142827',
                    }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-text font-[family-name:var(--font-display)]">
                  500+ students onboarded
                </p>
                <p className="text-xs text-text-lighter">
                  Across 20+ engineering colleges
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Preview card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-surface rounded-[var(--radius-2xl)] border border-border shadow-[var(--shadow-xl)] p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary-600 rounded-[var(--radius-lg)] flex items-center justify-center shadow-sm">
                    <span className="text-white text-lg">🧬</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-text font-[family-name:var(--font-display)]">
                      Career DNA Report
                    </h3>
                    <p className="text-xs text-text-lighter">
                      AI-generated career analysis
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Domain match */}
                  <div className="p-4 bg-accent-subtle rounded-[var(--radius-xl)] border border-primary-200/50">
                    <p className="label-caps text-primary-700 mb-1.5" style={{ fontSize: '0.625rem' }}>
                      Top Domain Match
                    </p>
                    <p className="text-lg font-bold text-text font-[family-name:var(--font-display)]">
                      Full-Stack Development
                    </p>
                    <div className="mt-3 flex items-center gap-2.5">
                      <div className="flex-1 h-2 bg-primary-100 rounded-full overflow-hidden">
                        <div className="h-full w-[92%] bg-gradient-to-r from-accent to-primary-400 rounded-full" />
                      </div>
                      <span className="text-xs font-bold text-primary-700 font-[family-name:var(--font-mono)] tabular-nums">
                        92%
                      </span>
                    </div>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 bg-surface-secondary rounded-[var(--radius-lg)] border border-border">
                      <p className="label-caps text-text-lighter mb-1" style={{ fontSize: '0.6rem' }}>
                        Thinking Style
                      </p>
                      <p className="text-sm font-semibold text-text font-[family-name:var(--font-display)]">
                        Analytical Builder
                      </p>
                    </div>
                    <div className="p-3.5 bg-surface-secondary rounded-[var(--radius-lg)] border border-border">
                      <p className="label-caps text-text-lighter mb-1" style={{ fontSize: '0.6rem' }}>
                        Verified Skills
                      </p>
                      <p className="text-sm font-semibold text-accent font-[family-name:var(--font-display)]">
                        4 badges earned
                      </p>
                    </div>
                  </div>

                  {/* Skill tags */}
                  <div className="flex items-center gap-2 pt-1">
                    {['React', 'Node.js', 'SQL', 'Git'].map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-accent-subtle text-primary-700 text-xs font-medium rounded-full border border-primary-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge — Skill Verified */}
              <div className="absolute -top-4 -right-4 bg-surface rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] border border-border px-4 py-3 animate-float">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg" role="img" aria-label="Verified">✅</span>
                  <div>
                    <p className="text-xs font-semibold text-text font-[family-name:var(--font-display)]">
                      Skill Verified
                    </p>
                    <p className="text-[10px] text-text-lighter">
                      JavaScript — Advanced
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating badge — Interview Score */}
              <div
                className="absolute -bottom-3 -left-3 bg-surface rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] border border-border px-4 py-3 animate-float"
                style={{ animationDelay: '3s' }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg" role="img" aria-label="Chart">📊</span>
                  <div>
                    <p className="text-xs font-semibold text-text font-[family-name:var(--font-display)]">
                      Interview Score
                    </p>
                    <p className="text-[10px] text-accent font-semibold font-[family-name:var(--font-mono)]">
                      8.5 / 10
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
