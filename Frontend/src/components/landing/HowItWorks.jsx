import { motion } from 'framer-motion';

const steps = [
  { number: '01', title: 'Discover Your DNA', description: 'Answer 18 structured questions about how you think, what excites you, and where your strengths lie.', icon: '🧬' },
  { number: '02', title: 'Verify Your Skills', description: 'Pick your claimed skills and solve real tasks. Earn verified badges that companies can trust.', icon: '✅' },
  { number: '03', title: 'Practice Interviews', description: 'Take adaptive AI mock interviews that adjust difficulty based on your performance in real time.', icon: '🎯' },
  { number: '04', title: 'Get Placed', description: 'Your verified profile and scores flow to your college TPO, attracting better companies to your campus.', icon: '🚀' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold mb-4 border border-primary-200">How It Works</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text mb-4">From Zero Direction to Placement Ready</h2>
          <p className="text-text-light max-w-2xl mx-auto">A step-by-step journey that turns uncertainty into a clear, verified career path.</p>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-primary to-primary-200 -translate-y-1/2" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} className="relative">
                <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 relative">
                  <div className="absolute -top-4 left-6 w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-xs font-bold shadow-md">{step.number}</div>
                  <div className="text-3xl mb-4 mt-2">{step.icon}</div>
                  <h3 className="text-base font-semibold text-text mb-2">{step.title}</h3>
                  <p className="text-sm text-text-light leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
