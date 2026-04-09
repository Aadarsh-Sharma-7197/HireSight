import { motion } from 'framer-motion';
import { Dna, BadgeCheck, MessageSquare, FileText } from 'lucide-react';
import Card from '../ui/Card';

const features = [
  {
    icon: Dna,
    title: 'Career DNA Report',
    description:
      'Answer structured questions and get an AI-generated career analysis that reveals your thinking style, domain fit, and a personalized roadmap.',
    color: 'bg-accent-subtle text-accent',
    borderAccent: 'group-hover:border-accent/20',
  },
  {
    icon: BadgeCheck,
    title: 'Skill Verification',
    description:
      'Replace self-reported skills with verified proof. Solve real tasks, get evaluated by AI, and earn verified badges companies can trust.',
    color: 'bg-info-subtle text-feat-blue',
    borderAccent: 'group-hover:border-feat-blue/20',
  },
  {
    icon: MessageSquare,
    title: 'AI Mock Interview',
    description:
      'Practice with an adaptive interview that changes questions based on your answers. Get scored on technical depth, communication, and problem solving.',
    color: 'bg-warning-subtle text-feat-amber',
    borderAccent: 'group-hover:border-feat-amber/20',
  },
  {
    icon: FileText,
    title: 'Diagnostic PDF Report',
    description:
      'After every interview, get a detailed PDF with your score breakdown, question analysis, gap diagnosis, and a 2-week action plan to improve.',
    color: 'bg-[rgba(139,92,246,0.08)] text-feat-purple',
    borderAccent: 'group-hover:border-feat-purple/20',
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-surface-secondary relative">
      {/* Subtle top gradient edge */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-accent-subtle text-primary-700 label-caps mb-5 border border-primary-200" style={{ fontSize: '0.6875rem' }}>
            Student Features
          </span>
          <h2
            className="font-[family-name:var(--font-display)] font-bold text-text mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          >
            Everything You Need to Get Placed
          </h2>
          <p className="text-text-light max-w-2xl mx-auto leading-relaxed">
            Four features that work together. Enter with no direction, exit with
            a verified profile, a clear roadmap, and proof of what you know.
          </p>
        </div>

        {/* Feature cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card hover className="h-full group">
                <div
                  className={`w-12 h-12 rounded-[var(--radius-lg)] ${f.color} flex items-center justify-center mb-5 transition-transform duration-[var(--duration-slow)] ease-[var(--ease-spring)] group-hover:scale-110`}
                >
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-semibold text-text font-[family-name:var(--font-display)] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-text-light leading-relaxed">
                  {f.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
