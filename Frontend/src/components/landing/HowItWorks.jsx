import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Discover Your DNA',
    description:
      'Answer 18 structured questions about how you think, what excites you, and where your strengths lie.',
    icon: '🧬',
  },
  {
    number: '02',
    title: 'Verify Your Skills',
    description:
      'Pick your claimed skills and solve real tasks. Earn verified badges that companies can trust.',
    icon: '✅',
  },
  {
    number: '03',
    title: 'Practice Interviews',
    description:
      'Take adaptive AI mock interviews that adjust difficulty based on your performance in real time.',
    icon: '🎯',
  },
  {
    number: '04',
    title: 'Get Placed',
    description:
      'Your verified profile and scores flow to your college TPO, attracting better companies to your campus.',
    icon: '🚀',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 relative">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-accent-subtle text-primary-700 label-caps mb-5 border border-primary-200" style={{ fontSize: '0.6875rem' }}>
            How It Works
          </span>
          <h2
            className="font-[family-name:var(--font-display)] font-bold text-text mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          >
            From Zero Direction to Placement Ready
          </h2>
          <p className="text-text-light max-w-2xl mx-auto leading-relaxed">
            A step-by-step journey that turns uncertainty into a clear, verified
            career path.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-[3.5rem] left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-primary-200 via-accent to-primary-200 rounded-full opacity-40" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <div className="bg-surface rounded-[var(--radius-2xl)] border border-border p-6 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] relative group">
                  {/* Step number */}
                  <div className="absolute -top-3.5 left-6 h-7 px-2.5 bg-gradient-to-r from-accent to-primary-600 text-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-[11px] font-bold font-[family-name:var(--font-mono)] tracking-wider">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="text-3xl mb-4 mt-3 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-spring)] group-hover:scale-110">
                    <span role="img" aria-hidden="true">{step.icon}</span>
                  </div>

                  <h3 className="text-base font-semibold text-text font-[family-name:var(--font-display)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
