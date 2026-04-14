import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/landing/Footer';
import Button from '../components/ui/Button';
import { Dna, BadgeCheck, MessageSquare, FileText } from 'lucide-react';

const detailedFeatures = [
  {
    id: 'career-dna',
    title: 'Career DNA Report',
    description: 'Answer structured, adaptive questions and get a hyper-detailed AI-generated career analysis. The DNA Report reveals your core thinking style, specific domain alignments (Frontend, Backend, Data, etc), and lays out a personalized month-by-month roadmap to get hire-ready.',
    bullets: ['Deep Cognitive Analysis', 'Domain Compatibility Scoring', 'Personalized Roadmap Generation'],
    icon: Dna,
    image: '/images/features/dna.png',
    accentColor: 'text-accent',
    bgAccent: 'bg-accent/10',
    borderAccent: 'border-accent/30',
  },
  {
    id: 'skill-verification',
    title: 'Skill Verification Badges',
    description: 'Stop relying on self-reported skills that recruiters ignore. Our robust IDE environment gives you real-world tasks to solve. The AI compiles, executes, and evaluates your code against strict production standards to award verifiable badges that prove your worth.',
    bullets: ['Real-world Production Tasks', 'Automated Code Evaluation', 'Recruiter-trusted Verification'],
    icon: BadgeCheck,
    image: '/images/features/skill.png',
    accentColor: 'text-feat-blue',
    bgAccent: 'bg-feat-blue/10',
    borderAccent: 'border-feat-blue/30',
  },
  {
    id: 'ai-mock-interview',
    title: 'Adaptive AI Mock Interview',
    description: 'Face an AI interviewer that dynamically adapts its questions based on your previous answers. It probes your technical depth, evaluates your communication clarity, and assesses problem-solving speed under pressure, simulating elite tech interviews.',
    bullets: ['Dynamic Follow-up Questions', 'Technical Depth Probing', 'Stress & Time Management Check'],
    icon: MessageSquare,
    image: '/images/features/interview.png',
    accentColor: 'text-feat-amber',
    bgAccent: 'bg-feat-amber/10',
    borderAccent: 'border-feat-amber/30',
  },
  {
    id: 'diagnostic-report',
    title: 'Diagnostic PDF Report',
    description: 'At the end of your session, you don\'t just get a pass/fail. You receive an exhaustive PDF breakdown covering every question asked, your specific knowledge gaps, space/time complexity analysis of your code, and an actionable 2-week plan to eliminate your weaknesses.',
    bullets: ['Granular Gap Diagnosis', 'Time Complexity Benchmarks', 'Downloadable PDF Export'],
    icon: FileText,
    image: '/images/features/report.png',
    accentColor: 'text-feat-purple',
    bgAccent: 'bg-feat-purple/10',
    borderAccent: 'border-feat-purple/30',
  }
];

function FeatureBlock({ feature, index }) {
  const isEven = index % 2 === 0;
  
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}>
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex-1 space-y-8"
          >
            <div className={`w-16 h-16 rounded-[var(--radius-xl)] ${feature.bgAccent} border border-white/5 flex items-center justify-center mb-6`}>
              <feature.icon className={`w-8 h-8 ${feature.accentColor}`} />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-text font-[family-name:var(--font-display)] leading-tight">
              {feature.title}
            </h2>
            
            <p className="text-lg text-text-light leading-relaxed">
              {feature.description}
            </p>
            
            <ul className="space-y-4 pt-4">
              {feature.bullets.map((bullet, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${feature.accentColor} bg-current`}></span>
                  <span className="text-text font-medium">{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 relative w-full aspect-[4/3] lg:aspect-square max-h-[600px]"
          >
            {/* Glowing background */}
            <div className={`absolute inset-0 blur-[100px] ${feature.bgAccent} opacity-50 -z-10 rounded-full`} />
            
            <div className={`relative w-full h-full rounded-[2rem] overflow-hidden border ${feature.borderAccent} bg-surface-dark/50 backdrop-blur-sm p-4 shadow-2xl group`}>
               <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-20 group-hover:opacity-100 opacity-0 transition-opacity duration-500 rounded-2xl" />
               <img 
                 src={feature.image} 
                 alt={feature.title} 
                 className="w-full h-full object-cover rounded-2xl opacity-90 transition-all duration-700 ease-[var(--ease-spring)] group-hover:opacity-100 group-hover:scale-105"
               />
               <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none z-30" />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      
      <main id="main-content" className="pt-24 lg:pt-32 pb-12">
        {/* Features Hero */}
        <section className="text-center py-20 px-6 max-w-4xl mx-auto relative">
          <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-[120px] opacity-40 pointer-events-none -z-10" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold tracking-wider uppercase text-sm mb-6 border border-accent/20">
              The Engine Room
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-display)] text-text mb-8 leading-tight tracking-tight"
          >
            Built to Prove Your <br className="hidden md:block"/> Absolute Best
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-text-light max-w-2xl mx-auto leading-relaxed"
          >
            Explore the powerful verification tools and AI-driven insights that bridge the gap between talented tech students and top-tier companies.
          </motion.p>
        </section>

        {/* Diagonal Separator */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent my-10" />

        {/* Detailed Feature Blocks */}
        <div className="relative">
          {/* Vertical connection line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent -translate-x-1/2 -z-10" />
          
          {detailedFeatures.map((feature, index) => (
            <FeatureBlock key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <section className="py-32 mx-4 sm:mx-6 lg:mx-8 mb-10 overflow-hidden relative mt-20">
          <div className="absolute inset-0 bg-surface-dark rounded-[2.5rem] shadow-2xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/40 via-transparent to-transparent pointer-events-none rounded-[2.5rem]" />
          
          {/* Abstract floating elements in CTA */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-feat-purple/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 text-center text-white px-6 py-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Ready to see it in action?
            </h2>
            <p className="text-blue-100/80 mb-10 max-w-xl mx-auto text-lg">
              Get early access to our platform and start replacing self-reported bullet points with undeniably verified technical proof.
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-white text-surface-dark hover:bg-gray-100 px-8 py-4 text-lg rounded-[var(--radius-xl)] font-bold shadow-[0_0_40px_rgba(255,255,255,0.15)] transition-all hover:scale-105">
                Join the Ecosystem
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
