import { motion } from 'framer-motion';
import { Dna, BadgeCheck, Target, Briefcase } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Discover Your DNA',
    description:
      'Answer 18 structured questions about how you think, what excites you, and where your strengths lie.',
    icon: Dna,
    color: 'text-brand bg-brand-subtle',
  },
  {
    number: '02',
    title: 'Verify Your Skills',
    description:
      'Pick your claimed skills and solve real tasks. Earn verified badges that companies can trust.',
    icon: BadgeCheck,
    color: 'text-success bg-success-light',
  },
  {
    number: '03',
    title: 'Practice Interviews',
    description:
      'Take adaptive AI mock interviews that adjust difficulty based on your performance in real time.',
    icon: Target,
    color: 'text-warning bg-warning-light',
  },
  {
    number: '04',
    title: 'Get Placed',
    description:
      'Your verified profile and scores flow to your college TPO, attracting better companies to your campus.',
    icon: Briefcase,
    color: 'text-info bg-info-light',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white relative">
      <div className="section-container">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
            How It Works
          </span>
          <h2
            className="font-heading font-bold text-text mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
          >
            From Zero Direction to Placement Ready
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto leading-relaxed">
            A step-by-step journey that turns uncertainty into a clear, verified career path.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-14 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-border" aria-hidden="true" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="relative"
              >
                <div className="bg-surface rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow duration-200 relative group">
                  {/* Step number */}
                  <div className="absolute -top-3 left-6 h-6 px-2.5 bg-brand text-white rounded-md flex items-center justify-center shadow-sm">
                    <span className="text-[11px] font-semibold font-mono tracking-wide">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-lg ${step.color} flex items-center justify-center mb-4 mt-2 transition-transform duration-200 group-hover:scale-105`}>
                    <step.icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <h3 className="text-sm font-semibold text-text font-heading mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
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
