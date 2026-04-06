import { motion } from 'framer-motion';
import { Dna, BadgeCheck, MessageSquare, FileText } from 'lucide-react';
import Card from '../ui/Card';

const features = [
  { icon: Dna, title: 'Career DNA Report', description: 'Answer structured questions and get an AI-generated career analysis that reveals your thinking style, domain fit, and a personalized roadmap.', color: 'bg-primary-50 text-primary' },
  { icon: BadgeCheck, title: 'Skill Verification', description: 'Replace self-reported skills with verified proof. Solve real tasks, get evaluated by AI, and earn verified badges companies can trust.', color: 'bg-blue-50 text-blue-600' },
  { icon: MessageSquare, title: 'AI Mock Interview', description: 'Practice with an adaptive interview that changes questions based on your answers. Get scored on technical depth, communication, and problem solving.', color: 'bg-amber-50 text-amber-600' },
  { icon: FileText, title: 'Diagnostic PDF Report', description: 'After every interview, get a detailed PDF with your score breakdown, question analysis, gap diagnosis, and a 2-week action plan to improve.', color: 'bg-purple-50 text-purple-600' },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-surface-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold mb-4 border border-primary-200">Student Features</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text mb-4">Everything You Need to Get Placed</h2>
          <p className="text-text-light max-w-2xl mx-auto">Four features that work together. Enter with no direction, exit with a verified profile, a clear roadmap, and proof of what you know.</p>
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>
              <Card hover className="h-full">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-5`}><f.icon className="w-6 h-6" /></div>
                <h3 className="text-base font-semibold text-text mb-2">{f.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{f.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
