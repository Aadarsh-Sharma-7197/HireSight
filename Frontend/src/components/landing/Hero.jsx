import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-100 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium text-primary-700">AI-Powered Placement Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text leading-[1.1] mb-6">
              Discover Your{' '}
              <span className="text-primary">Career Path</span>{' '}
              & Prove Your Skills
            </h1>

            <p className="text-lg text-text-light max-w-lg mb-8 leading-relaxed">
              HireSight bridges the gap between students, colleges, and companies with verified skill data,
              AI-powered career guidance, and real placement intelligence.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/register"><Button size="xl" iconRight={ArrowRight}>Get Started Free</Button></Link>
              <a href="#how-it-works"><Button variant="outline" size="xl" icon={Play}>See How It Works</Button></a>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {['A', 'B', 'C', 'D'].map((letter, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-semibold"
                    style={{ backgroundColor: ['#419073', '#5bb892', '#75c9a5', '#a3dbc3'][i], color: i < 2 ? '#fff' : '#2E2F2F' }}>
                    {letter}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-text">500+ students onboarded</p>
                <p className="text-xs text-text-lighter">Across 20+ engineering colleges</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }} className="hidden lg:block">
            <div className="relative">
              <div className="bg-surface rounded-2xl border border-border shadow-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"><span className="text-white text-lg">🧬</span></div>
                  <div>
                    <h3 className="text-sm font-semibold text-text">Career DNA Report</h3>
                    <p className="text-xs text-text-lighter">AI-generated career analysis</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-primary-50 rounded-xl">
                    <p className="text-xs font-medium text-primary-700 mb-2">Top Domain Match</p>
                    <p className="text-lg font-bold text-text">Full-Stack Development</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-primary-100 rounded-full overflow-hidden"><div className="h-full w-[92%] bg-primary rounded-full" /></div>
                      <span className="text-xs font-semibold text-primary-700">92%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-surface-secondary rounded-lg"><p className="text-xs text-text-lighter mb-1">Thinking Style</p><p className="text-sm font-semibold text-text">Analytical Builder</p></div>
                    <div className="p-3 bg-surface-secondary rounded-lg"><p className="text-xs text-text-lighter mb-1">Verified Skills</p><p className="text-sm font-semibold text-primary">4 badges earned</p></div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    {['React', 'Node.js', 'SQL', 'Git'].map((skill) => (
                      <span key={skill} className="px-2.5 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full border border-primary-200">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-surface rounded-xl shadow-lg border border-border px-4 py-3 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-2"><span className="text-lg">✅</span><div><p className="text-xs font-semibold text-text">Skill Verified</p><p className="text-[10px] text-text-lighter">JavaScript — Advanced</p></div></div>
              </div>
              <div className="absolute -bottom-3 -left-3 bg-surface rounded-xl shadow-lg border border-border px-4 py-3">
                <div className="flex items-center gap-2"><span className="text-lg">📊</span><div><p className="text-xs font-semibold text-text">Interview Score</p><p className="text-[10px] text-primary font-semibold">8.5 / 10</p></div></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
