import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import HowItWorks from '../components/landing/HowItWorks';
import Footer from '../components/landing/Footer';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { 
  ChevronRight, 
  HelpCircle, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Target, 
  Brain, 
  Database,
  BarChart2
} from 'lucide-react';
import { clsx } from "clsx";

export default function HowItWorksPage() {
  const faqs = [
    {
      q: "How does the engine verify my technical depth?",
      a: "Our verification environment presents industrial production tasks mirroring actual architectural constraints. The system evaluates logic, correctness, and time complexity in real-time."
    },
    {
      q: "Is the simulation protocol entirely autonomous?",
      a: "Yes. From the initial DNA mapping to the final adaptive interview and diagnostic report, our multi-agent architecture handles the entire placement pipeline securely."
    },
    {
      q: "How do institutional TPOs utilize this data?",
      a: "TPOs access a centralized dashboard visualizing batch readiness. They can generate filterable pitch roadmaps and identify strategic remediation paths for students."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main id="main-content" className="pt-24 lg:pt-32 pb-16">
        {/* Protocol Hero */}
        <section className="text-center py-24 px-6 max-w-5xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-brand/5 rounded-full blur-[140px] opacity-[0.15] pointer-events-none -z-10" />
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Badge variant="primary" size="lg" className="px-5 py-2 uppercase tracking-[0.25em] font-mono border-brand/10 bg-brand/5 text-[10px]">
              The Placement Pipeline
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading text-text mb-10 leading-[0.95] tracking-tight"
          >
            Tactical Progression <br className="hidden md:block"/> and Verification
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Understand the step-by-step handshake between your professional DNA and our industrial verification engine.
          </motion.p>
        </section>

        {/* Global Pipeline Component */}
        <HowItWorks />

        {/* Deep Dive Section / FAQ - High-end Cards */}
        <section className="py-24 max-w-5xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
             <Badge variant="neutral" size="sm" className="bg-surface-muted text-text-dim border-border uppercase tracking-widest font-bold">Inquiry Terminal</Badge>
             <h2 className="text-3xl md:text-4xl font-bold text-text font-heading tracking-tight">System FAQ</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-border p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/5 border border-brand/10 flex items-center justify-center mb-6 group-hover:bg-brand group-hover:text-white transition-all">
                  <HelpCircle className="w-5 h-5 text-brand group-hover:text-white" />
                </div>
                <h3 className="text-base font-bold text-text mb-4 font-heading leading-snug">
                  {faq.q}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed font-medium">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Tactical Footnote / Final CTA */}
        <section className="py-24 mx-6 lg:mx-10 my-20">
          <div className="relative bg-text rounded-[3rem] overflow-hidden p-12 lg:p-24 text-center group shadow-2xl">
            <div className="absolute inset-0 bg-brand/10 blur-[150px] opacity-20 pointer-events-none" aria-hidden="true" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 space-y-10"
            >
              <div className="flex justify-center gap-4">
                 {[ShieldCheck, Database, BarChart2].map((Icon, idx) => (
                    <div key={idx} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-light">
                       <Icon className="w-6 h-6" />
                    </div>
                 ))}
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight max-w-2xl mx-auto">
                Begin Your <span className="text-brand">Evaluation Ritual</span>
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button size="lg" className="h-16 px-12 text-[13px] font-bold uppercase tracking-widest bg-brand text-white border-none shadow-2xl shadow-brand/20 hover:scale-105 active:scale-95 transition-all">
                    Start Initial Assessment
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="ghost" size="lg" className="h-16 px-12 text-[13px] font-bold uppercase tracking-widest text-white/70 hover:text-white hover:bg-white/5">
                    Access Dashboard
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
