import { motion } from 'framer-motion';
import { GraduationCap, Building2, Rocket, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const cards = [
  {
    badge: 'Students',
    badgeBg: 'bg-emerald-500/15 text-emerald-400',
    icon: GraduationCap,
    title: 'Free',
    subtitle: 'For students & graduates',
    bullets: [
      'AI Career DNA & 6-month roadmap',
      'Live 1-on-1 skill verification',
      'GitHub & LeetCode auto-sync',
      'Matched campus hiring companies',
      'Verified engineering dossier',
    ],
    cta: 'Get started',
    link: '/register',
  },
  {
    badge: 'Placement Cells',
    badgeBg: 'bg-amber-500/15 text-amber-400',
    icon: Building2,
    title: 'Campus',
    subtitle: 'Full batch intelligence suite',
    bullets: [
      'Live batch readiness analytics',
      'One-click shareable Pitch Reports',
      'AI gap analysis from feedback',
      'Real-time student metric sync',
      'Dedicated TPO workspace',
    ],
    cta: 'Get started',
    link: '/login',
  },
  {
    badge: 'Recruiters',
    badgeBg: 'bg-pink-500/15 text-pink-400',
    icon: Rocket,
    title: 'Direct',
    subtitle: 'Verified campus hiring tools',
    bullets: [
      'Pre-verified student dossiers',
      'Live GitHub & LeetCode proof',
      '4-axis structured feedback forms',
      'Domain-filtered talent pools',
      'Instant campus coordination',
    ],
    cta: 'Get started',
    link: '/login',
  },
];

function CornerClover({ className }) {
  return (
    <div className={`hidden md:flex items-center justify-center w-28 h-28 rounded-[2.2rem] bg-white/[0.04] rotate-12 pointer-events-none ${className}`} aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_12px_#ec4899]" />
    </div>
  );
}

export default function EmpowerSection() {
  return (
    <section className="bg-[#0a0a0c] text-white relative overflow-hidden">
      {/* Part A: Community Counter Band */}
      <div className="relative py-24 lg:py-32 border-b border-white/[0.07]">
        <CornerClover className="absolute top-10 left-10" />
        <CornerClover className="absolute top-10 right-10 -rotate-12" />
        <CornerClover className="absolute bottom-10 left-16 -rotate-6" />
        <CornerClover className="absolute bottom-10 right-16 rotate-6" />

        <div className="section-container relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-heading font-bold text-white leading-[1.15] tracking-tight max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
          >
            Join our community <br />
            of{' '}
            <span className="inline-block bg-[#fde047] text-[#0a0a0c] px-3 py-0.5 rounded-lg">
              5,000+
            </span>{' '}
            students
          </motion.h2>
        </div>
      </div>

      {/* Part B: 3 Dark Role Cards */}
      <div className="py-24 lg:py-28">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-xl mx-auto mb-14"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-[#fde047] text-[#0a0a0c] text-xs font-bold mb-4">
              Built for All
            </span>
            <h2
              className="font-heading font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)' }}
            >
              Start for free. <br />
              Scale your campus.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {cards.map((card, i) => (
              <motion.div
                key={card.badge}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-3xl bg-[#141417] border border-white/[0.08] p-7 flex flex-col justify-between hover:border-brand/50 transition-colors duration-300"
              >
                <div>
                  <div className="flex flex-col items-center text-center mb-6">
                    <div className={`w-11 h-11 rounded-full ${card.badgeBg} flex items-center justify-center mb-3`}>
                      <card.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="px-3 py-0.5 rounded-full bg-white/[0.06] text-[11px] font-medium text-white/75 mb-4">
                      {card.badge}
                    </span>
                    <p className="text-4xl font-bold font-heading text-white mb-1">{card.title}</p>
                    <p className="text-xs text-white/50">{card.subtitle}</p>
                  </div>

                  <ul className="space-y-3 mb-8 pt-5 border-t border-white/[0.08]">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/80">
                        <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-white/80" aria-hidden="true" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={card.link}
                  className="w-full py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-semibold text-center transition-colors shadow-lg shadow-brand/20"
                >
                  {card.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
