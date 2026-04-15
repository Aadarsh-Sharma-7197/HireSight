import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is HireSight?',
    answer: 'HireSight is an AI-powered campus placement platform that helps students discover their career path through Career DNA analysis, verify their skills with real challenges, and connect with companies through their college placement cell.',
  },
  {
    question: 'How does Career DNA analysis work?',
    answer: 'You answer 18 structured questions about your thinking patterns, interests, and strengths. Our AI analyzes your responses to identify your ideal tech domain, confidence level, and creates a personalized roadmap for your career development.',
  },
  {
    question: 'What does skill verification involve?',
    answer: 'You select your claimed skills and solve real-world tasks evaluated by AI and industry mentors. Once verified, you earn badges that companies can trust — replacing self-reported skills with proven credentials.',
  },
  {
    question: 'Is HireSight free for students?',
    answer: 'Yes, HireSight is free for students from partner institutions. Your college placement cell provides access through their institutional license.',
  },
  {
    question: 'How do TPOs and placement cells benefit?',
    answer: 'Placement officers get a complete dashboard with batch analytics, can generate pitch reports for companies, identify curriculum gaps, and track placement outcomes — all powered by verified student data.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-medium mb-4 border border-brand/10">
              FAQ
            </span>
            <h2 className="font-heading font-bold text-text text-2xl lg:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-xl overflow-hidden bg-surface"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-surface-muted transition-colors duration-150"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-sm font-medium text-text pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-text-dim shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5">
                        <p className="text-sm text-text-muted leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
