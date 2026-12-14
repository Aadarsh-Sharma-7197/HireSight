import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const AUTOPLAY_MS = 4500;

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'B.Tech CSE, ITS Engineering College',
    badge: 'Placed · Full-Stack Engineer',
    content:
      'HireSight helped me understand my Career DNA and land a role that matches my strengths. Earning verified skill badges gave recruiters real confidence in what I could build.',
  },
  {
    name: 'Rahul Kumar',
    role: 'Software Engineer, Placed via HireSight',
    badge: 'Verified · Backend & DSA',
    content:
      'The live skill verification and mock interviews felt just like real technical rounds. The diagnostic feedback showed me the exact gaps to fix before campus placements started.',
  },
  {
    name: 'Dr. Meena Singh',
    role: 'Training & Placement Officer',
    badge: 'Institutional Partner',
    content:
      'HireSight transformed how we run placements. Instead of chasing spreadsheets, we share live verified talent pools and AI pitch reports that visiting companies genuinely trust.',
  },
  {
    name: 'Ananya Verma',
    role: 'Final Year IT, Placed at Fintech Startup',
    badge: 'Career DNA · 94% Fit',
    content:
      'Syncing my GitHub and LeetCode profiles alongside verified interview badges turned my profile into a complete engineering dossier that stood out immediately.',
  },
  {
    name: 'Vikram Nair',
    role: 'Engineering Hiring Lead',
    badge: 'Campus Recruiter',
    content:
      'Reviewing pre-verified candidates with structured technical feedback and real coding activity saved our panel hours of initial screening during campus drives.',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const goNext = () =>
    setActive((prev) => (prev + 1) % testimonials.length);

  const current = testimonials[active];
  const nextPreview = testimonials[(active + 1) % testimonials.length];

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
              Reviews &amp; Stories
            </span>
            <h2 className="font-heading font-bold text-text text-3xl lg:text-4xl leading-tight mb-4">
              Trusted by Students, TPOs &amp; Recruiters
            </h2>
            <p className="text-sm text-text-muted max-w-md mb-8 leading-relaxed">
              Hear from students who discovered their career path, placement cells managing batch readiness, and recruiters hiring verified talent.
            </p>

            {/* Controls & Indicators */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous review"
                  className="w-9 h-9 rounded-full border border-border bg-surface hover:border-brand hover:text-brand flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next review"
                  className="w-9 h-9 rounded-full border border-border bg-surface hover:border-brand hover:text-brand flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Review selector">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show review by ${t.name}`}
                    aria-selected={i === active}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === active ? 'w-7 bg-brand' : 'w-2 bg-border hover:bg-text-dim'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right side: Auto-rotating showcase */}
          <div
            className="lg:col-span-7 space-y-4"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative rounded-2xl bg-brand text-white p-7 sm:p-9 shadow-xl overflow-hidden min-h-[260px] flex flex-col justify-between">
              {/* Subtle glow */}
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-white/10 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                  className="relative z-10 space-y-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 text-white fill-white"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-medium text-white/95">
                      {current.badge}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Quote className="w-6 h-6 text-white/40 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-base sm:text-lg leading-relaxed text-white/95 font-medium">
                      {current.content}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center text-sm font-bold">
                      {current.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{current.name}</p>
                      <p className="text-xs text-white/75">{current.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Auto-advance progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/15">
                {!paused && (
                  <motion.div
                    key={active}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                    className="h-full bg-white/75 origin-left"
                  />
                )}
              </div>
            </div>

            {/* Up-next subtle preview card */}
            <button
              type="button"
              onClick={goNext}
              className="w-full text-left rounded-xl border border-border bg-surface-muted/50 hover:bg-surface-muted px-5 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-brand-subtle text-brand flex items-center justify-center text-xs font-bold shrink-0">
                  {nextPreview.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-text truncate">
                    Up Next: {nextPreview.name} · <span className="text-text-muted font-normal">{nextPreview.role}</span>
                  </p>
                  <p className="text-xs text-text-muted truncate">&ldquo;{nextPreview.content}&rdquo;</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-text-dim group-hover:text-brand group-hover:translate-x-0.5 transition-all shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
