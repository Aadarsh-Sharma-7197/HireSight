import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/landing/Footer';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { 
  Dna, 
  BadgeCheck, 
  MessageSquare, 
  FileText, 
  ChevronRight, 
  ShieldCheck, 
  Target, 
  Zap, 
  Brain, 
  Monitor 
} from 'lucide-react';
import { clsx } from "clsx";

const detailedFeatures = [
  {
    id: 'career-dna',
    title: 'Career DNA Identification',
    description: 'Synthesize your professional trajectory through our 18-point neural mapping protocol. Our analysis engine reveals deep cognitive patterns, multi-domain industrial compatibility, and generates a phase-wise tactical roadmap for targeted growth.',
    bullets: ['Neural Pattern Recognition', 'Cross-domain Alignment Matrix', 'Strategic Growth Roadmapping'],
    icon: Brain,
    image: '/images/features/dna.png',
    accentColor: 'text-brand',
    bgAccent: 'bg-brand/5',
    borderAccent: 'border-brand/10',
  },
  {
    id: 'skill-verification',
    title: 'Industrial Skill Verification',
    description: 'Replace ambiguity with cryptographic proof. Our live verification environments challenge your technical depth with industrial production tasks. Every line of code is evaluated against architectural standards to award institutional badges.',
    bullets: ['Production-grade Evaluation', 'Verifiable Knowledge Badges', 'Institutional Integrity Audit'],
    icon: ShieldCheck,
    image: '/images/features/skill.png',
    accentColor: 'text-brand',
    bgAccent: 'bg-brand/5',
    borderAccent: 'border-brand/10',
  },
  {
    id: 'ai-mock-interview',
    title: 'Adaptive AI Simulation',
    description: 'Experience high-fidelity simulations with our adaptive evaluation engine. The system probes technical depth and communication clarity in real-time, adjusting difficulty based on your neural profile to simulate elite industrial screening.',
    bullets: ['Contextual Inquiry Engine', 'Communication Clarity Audit', 'Stress and Latency Diagnostics'],
    icon: Monitor,
    image: '/images/features/interview.png',
    accentColor: 'text-brand',
    bgAccent: 'bg-brand/5',
    borderAccent: 'border-brand/10',
  },
  {
    id: 'diagnostic-report',
    title: 'Comprehensive Gap Diagnostics',
    description: 'Post-session insights that go beyond binary metrics. Our diagnostic platform generates exhaustive performance analytics, covering space/time complexity, identified knowledge discrepancies, and a 14-day industrial remediation plan.',
    bullets: ['Algorithmic Gap Mapping', 'Complexity Analytics (O-notation)', 'Downloadable Audit Reports'],
    icon: Target,
    image: '/images/features/report.png',
    accentColor: 'text-brand',
    bgAccent: 'bg-brand/5',
    borderAccent: 'border-brand/10',
  }
];

function FeatureBlock({ feature, index }) {
  const isEven = index % 2 === 0;
  
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden group">
      <div className="max-w-7xl mx-auto px-6">
        <div className={clsx(
          "flex flex-col lg:items-center gap-16 lg:gap-32",
          isEven ? "lg:flex-row" : "lg:flex-row-reverse"
        )}>
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 space-y-10"
          >
            <div className={`w-14 h-14 rounded-2xl ${feature.bgAccent} border border-border flex items-center justify-center mb-8 shadow-sm`}>
              <feature.icon className={`w-7 h-7 ${feature.accentColor}`} />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-text font-heading tracking-tight leading-[1.1]">
                {feature.title}
              </h2>
              
              <p className="text-lg text-text-muted leading-relaxed font-medium">
                {feature.description}
              </p>
            </div>
            
            <ul className="space-y-5 pt-4">
              {feature.bullets.map((bullet, i) => (
                <li key={i} className="flex items-center gap-4 group/item">
                  <div className={`w-1.5 h-1.5 rounded-full ${feature.accentColor} transition-transform group-hover/item:scale-150`}></div>
                  <span className="text-[13px] font-bold text-text uppercase tracking-widest leading-none">{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Button variant="ghost" className="px-0 text-brand text-xs font-bold uppercase tracking-[0.2em] hover:bg-transparent hover:translate-x-1" iconRight={ChevronRight}>Explore Protocol</Button>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex-1 relative w-full aspect-[4/3] lg:aspect-square"
          >
            {/* Background Glow */}
            <div className={`absolute inset-0 blur-[120px] ${feature.bgAccent} opacity-[0.4] -z-10 rounded-full scale-110 group-hover:scale-125 transition-transform duration-[3000ms]`} />
            
            <div className={`relative w-full h-full rounded-[2.5rem] overflow-hidden border ${feature.borderAccent} bg-white shadow-2xl group`}>
               <div className="absolute inset-0 bg-gradient-to-tr from-brand/5 to-transparent pointer-events-none z-10" />
               <img 
                 src={feature.image} 
                 alt={feature.title} 
                 className="w-full h-full object-cover rounded-[2.5rem] transition-all duration-1000 ease-[var(--ease-spring)] group-hover:scale-105"
               />
               <div className="absolute inset-x-0 bottom-0 p-8 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white shadow-xl">
                    <p className="text-[10px] font-bold text-brand uppercase tracking-widest text-center">Module HS-{feature.id.toUpperCase()}</p>
                  </div>
               </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main id="main-content" className="pt-24 lg:pt-32 pb-16">
        {/* Features Hero - Absolute Luxury Aesthetics */}
        <section className="text-center py-24 px-6 max-w-5xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-brand/5 rounded-full blur-[140px] opacity-[0.15] pointer-events-none -z-10" />
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge variant="primary" size="lg" className="px-5 py-2 uppercase tracking-[0.25em] font-mono border-brand/10 bg-brand/5 text-[10px]">
              System Capabilities
            </Badge>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading text-text mb-10 leading-[0.95] tracking-tight"
          >
            Engineering Proof <br className="hidden md:block"/> at Absolute Depth
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed font-medium"
          >
            Explore the sophisticated identification protocols and AI-powered diagnostics that bridge the gap between elite talent and industrial demand.
          </motion.p>
        </section>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent my-10" />
        </div>

        {/* Feature Blocks Loop */}
        <div className="relative">
          {detailedFeatures.map((feature, index) => (
            <FeatureBlock key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* Global CTA - High Visibility */}
        <section className="py-24 mx-6 lg:mx-10 my-20">
          <div className="relative bg-text rounded-[3rem] overflow-hidden p-12 lg:p-24 text-center group shadow-2xl">
            <div className="absolute inset-0 bg-brand/10 blur-[150px] opacity-20 pointer-events-none" aria-hidden="true" />
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand blur-[120px] opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-[3000ms]" aria-hidden="true" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 space-y-10"
            >
              <h2 className="text-4xl md:text-6xl font-bold font-heading text-white tracking-tight leading-tight max-w-3xl mx-auto">
                Integrate with the <br /> <span className="text-brand">HireSight Ecosystem</span>
              </h2>
              <p className="text-white/60 text-lg max-w-xl mx-auto leading-relaxed font-medium">
                Initialize your professional DNA and start replacing ambiguous credentials with verifiable industrial proof.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link to="/register">
                  <Button size="lg" className="h-16 px-12 text-[13px] font-bold uppercase tracking-widest bg-brand text-white border-none shadow-2xl shadow-brand/20 hover:scale-105 active:scale-95 transition-all">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="ghost" size="lg" className="h-16 px-12 text-[13px] font-bold uppercase tracking-widest text-white/70 hover:text-white hover:bg-white/5">
                    Read Manifesto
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
