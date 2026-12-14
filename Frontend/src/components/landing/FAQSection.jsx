import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const faqs = [
  {
    question: 'What is HireSight?',
    answer:
      'HireSight is an AI-powered campus placement platform that helps students discover their career path through Career DNA analysis, verify their skills with live assessments, and connect with companies through their college placement cell.',
  },
  {
    question: 'How does Career DNA analysis work?',
    answer:
      'You answer 10 structured questions about your thinking patterns, interests, and strengths. Our AI analyzes your responses to identify your ideal tech domain, confidence level, and creates a personalized roadmap for your career development.',
  },
  {
    question: 'What does skill verification involve?',
    answer:
      'You book a verification session for your claimed domain and demonstrate your skills in a live 1-on-1 evaluation. Once verified, you earn badges that companies can trust—replacing self-reported skills with proven credentials.',
  },
  {
    question: 'Is HireSight free for students?',
    answer:
      'Yes, HireSight is free for students from partner institutions. Your college placement cell provides access through their institutional license.',
  },
  {
    question: 'How do TPOs and placement cells benefit?',
    answer:
      'Placement officers get a unified dashboard with batch analytics, shareable pitch reports for companies, AI-powered gap analysis from recruiter feedback, and live GitHub/LeetCode talent pool syncing.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-surface-muted/70">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-4"
          >
            <span className="inline-block px-3 py-1.5 rounded-full bg-brand-subtle text-brand text-xs font-semibold border border-brand/10">
              FAQ
            </span>
            <h2
              className="font-heading font-bold text-text leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-text-muted leading-relaxed max-w-sm">
              Everything you need to know about Career DNA, live skill verification, and institutional placement tools.
            </p>
            <div className="pt-2">
              <Link to="/register">
                <Button variant="outline" size="sm" iconRight={ArrowRight}>
                  Get Started Free
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-border rounded-xl overflow-hidden bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-surface-muted/50 transition-colors duration-150 cursor-pointer"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-sm font-semibold text-text pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-text-dim shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180 text-brand' : ''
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
                      transition={{ duration: 0.22 }}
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
        </div>
      </div>
    </section>
  );
}
