import { motion } from 'framer-motion';
import { Dna, BarChart3, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const primaryNodes = [
  { title: 'Map Career DNA', dot: 'bg-brand' },
  { title: 'Verify Live Skills', dot: 'bg-brand' },
  { title: 'Sync Coding Proof', dot: 'bg-brand' },
  { title: 'Match Hiring Drives', dot: 'bg-brand' },
];

const secondaryNodes = [
  { title: 'Identify Curriculum Gaps', dot: 'bg-brand' },
  { title: 'Generate Pitch Reports', dot: 'bg-brand' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white">
      <div className="section-container text-center">
        {/* 3 small floating icon squares */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 shadow-xs">
            <Dna className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500 shadow-xs">
            <BarChart3 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-brand-subtle border border-brand/15 flex items-center justify-center text-brand shadow-xs">
            <Zap className="w-4 h-4" aria-hidden="true" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto space-y-4 mb-10"
        >
          <h2
            className="font-heading font-bold text-[#0a0a0c] leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)' }}
          >
            Build better placements with a <br className="hidden sm:block" />
            data-centric approach
          </h2>
          <p className="text-sm sm:text-base text-text-muted max-w-lg mx-auto leading-relaxed">
            With HireSight, skill verification, readiness tracking, and recruiter insights stay connected across the entire campus workflow.
          </p>
        </motion.div>

        {/* Blue Central Hub Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block relative z-10"
        >
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-brand hover:bg-brand-hover text-white text-sm font-semibold shadow-lg shadow-brand/25 transition-all"
          >
            AI Placement Workflow
          </Link>
        </motion.div>

        {/* Branching Connector Tree (Desktop SVG lines) */}
        <div className="hidden lg:block max-w-4xl mx-auto -mt-1 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 900 72" className="w-full h-16" fill="none">
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              d="M450 0 V24 M112 24 H788 M112 24 V72 M337 24 V72 M563 24 V72 M788 24 V72"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Row 1: 4 Workflow Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto mt-6 lg:mt-0">
          {primaryNodes.map((node, i) => (
            <motion.div
              key={node.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-2xl bg-white border border-border p-5 text-left shadow-xs hover:shadow-md hover:border-brand/30 transition-all"
            >
              <span className={`inline-block w-2 h-2 rounded-full ${node.dot} mb-4`} />
              <p className="text-sm font-semibold text-text leading-snug">{node.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Connector to Row 2 */}
        <div className="hidden lg:block max-w-xl mx-auto pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 500 44" className="w-full h-10" fill="none">
            <motion.path
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              d="M125 0 V44 M375 0 V44"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Row 2: 2 Secondary Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl mx-auto mt-4 lg:mt-0">
          {secondaryNodes.map((node, i) => (
            <motion.div
              key={node.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.08 }}
              className="rounded-2xl bg-white border border-border p-5 text-left shadow-xs hover:shadow-md hover:border-brand/30 transition-all"
            >
              <span className={`inline-block w-2 h-2 rounded-full ${node.dot} mb-4`} />
              <p className="text-sm font-semibold text-text leading-snug">{node.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
