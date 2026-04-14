import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import HowItWorks from '../components/landing/HowItWorks';
import Footer from '../components/landing/Footer';
import Button from '../components/ui/Button';

export default function HowItWorksPage() {
  const faqs = [
    {
      q: "How does the AI verify my skills?",
      a: "Our AI presents real-world coding tasks mirroring actual production issues. It compiles, runs your code, and evaluates it on correctness, time complexity, and readability."
    },
    {
      q: "Is it entirely automated?",
      a: "Yes. From the initial DNA generation to the final adaptive interview and PDF report, our multi-agent architecture handles the entire placement pipeline securely and quickly."
    },
    {
      q: "How do colleges use this data?",
      a: "TPOs access an aggregate dashboard showing the readiness of their batch. They can generate filterable pitch links mapping directly to company job descriptions."
    }
  ];

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main id="main-content" className="pt-24 lg:pt-32 pb-12">
        {/* Step-by-step Hero */}
        <section className="text-center py-16 px-6 max-w-4xl mx-auto relative">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold font-[family-name:var(--font-display)] text-text mb-6"
          >
            The HireSight Pipeline
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            Understanding how you move from a blank profile to a highly verified, hireable candidate.
          </motion.p>
        </section>

        <HowItWorks />

        {/* FAQ Section */}
        <section className="py-24 bg-surface max-w-[60rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text font-[family-name:var(--font-display)]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-surface-secondary border border-border p-6 rounded-[var(--radius-xl)] shadow-sm">
                <h3 className="text-lg font-bold text-text mb-2 flex items-center gap-2">
                  <span className="text-accent">Q:</span> {faq.q}
                </h3>
                <p className="text-text-light leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 text-center">
          <Link to="/register">
            <Button size="lg" className="bg-accent text-white shadow-lg shadow-accent/20">Check it out now</Button>
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
