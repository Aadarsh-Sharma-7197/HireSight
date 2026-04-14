import { motion } from 'framer-motion';
import { Dna, BadgeCheck, MessageSquare, FileText } from 'lucide-react';
import Card from '../ui/Card';

const features = [
  {
    icon: Dna,
    title: 'Career DNA Report',
    description:
      'Answer structured questions and get an AI-generated career analysis that reveals your thinking style, domain fit, and a personalized roadmap.',
    color: 'bg-brand-subtle text-brand',
  },
  {
    icon: BadgeCheck,
    title: 'Skill Verification',
    description:
      'Replace self-reported skills with verified proof. Solve real tasks, get evaluated by AI, and earn verified badges companies can trust.',
    color: 'bg-success-light text-success',
  },
  {
    icon: MessageSquare,
    title: 'AI Mock Interview',
    description:
      'Practice with an adaptive interview that changes questions based on your answers. Get scored on technical depth, communication, and problem solving.',
    color: 'bg-warning-light text-warning',
  },
  {
    icon: FileText,
    title: 'Diagnostic Report',
    description:
      'After every interview, get a detailed report with your score breakdown, question analysis, gap diagnosis, and a 2-week action plan to improve.',
    color: 'bg-info-light text-info',
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-surface-muted relative">
      <div className="section-container">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
            Student Features
          </span>
          <h2
            className="font-heading font-bold text-text mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
          >
            Everything You Need to Get Placed
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto leading-relaxed">
            Four features that work together. Enter with no direction, exit with
            a verified profile, a clear roadmap, and proof of what you know.
          </p>
        </div>

        {/* Feature cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card hover className="h-full group">
                <div
                  className={`w-11 h-11 rounded-xl ${f.color} flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105`}
                >
                  <f.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-text font-heading mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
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
