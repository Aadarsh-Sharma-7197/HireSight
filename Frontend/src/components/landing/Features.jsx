import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Activity, ShieldCheck, Plus, Github, Code2, Linkedin } from 'lucide-react';

const pipelineItems = [
  {
    icon: Sparkles,
    iconBg: 'bg-pink-100 text-pink-600',
    title: 'Automated Career DNA',
    subtitle: 'Instant 3-layer AI mapping for every student.',
  },
  {
    icon: Activity,
    iconBg: 'bg-amber-100 text-amber-600',
    title: 'Real-Time Skill Verification',
    subtitle: 'Live 1-on-1 assessments & verified domain badges.',
  },
  {
    icon: ShieldCheck,
    iconBg: 'bg-brand-subtle text-brand',
    title: 'Centralized TPO Governance',
    subtitle: 'Unified batch readiness, gap reports, & pitch links.',
  },
];

const initialIntegrations = [
  { id: 'github', name: 'GitHub Repos', detail: '9 Public Repos', icon: Github, color: 'text-text', bg: 'bg-surface-muted', enabled: true },
  { id: 'leetcode', name: 'LeetCode Stats', detail: '513 Solved', icon: Code2, color: 'text-amber-600', bg: 'bg-amber-50', enabled: true },
  { id: 'linkedin', name: 'LinkedIn Profile', detail: 'Auto-Verified', icon: Linkedin, color: 'text-blue-600', bg: 'bg-blue-50', enabled: false },
];

export default function Features() {
  const [activeRow, setActiveRow] = useState(0);
  const [integrations, setIntegrations] = useState(initialIntegrations);

  const toggleIntegration = (id) => {
    setIntegrations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );
  };

  return (
    <section id="features" className="py-20 lg:py-28 bg-[#fafafa]">
      <div className="section-container">
        {/* Top Yellow Pill + Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#fde047] text-[#0a0a0c] text-xs font-bold mb-4">
            Features
          </span>
          <h2
            className="font-heading font-bold text-[#0a0a0c] leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)' }}
          >
            Manage placements to <br className="hidden sm:block" />
            industry requirements
          </h2>
        </motion.div>

        {/* 2 Large Interactive Showcase Cards */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-white border border-border p-7 sm:p-9 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
          >
            <div className="rounded-2xl bg-[#fafafa] border border-border/80 p-4 space-y-3 mb-8">
              {pipelineItems.map((item, idx) => {
                const isSelected = activeRow === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onMouseEnter={() => setActiveRow(idx)}
                    onClick={() => setActiveRow(idx)}
                    className={`w-full text-left flex items-start gap-3.5 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-border shadow-md translate-x-1'
                        : 'bg-white/60 border-transparent hover:bg-white'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0`}>
                      <item.icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-text">{item.title}</p>
                      <p className="text-[11px] sm:text-xs text-text-muted mt-0.5">{item.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="text-center px-2">
              <h3 className="text-xl font-bold font-heading text-[#0a0a0c] mb-2">
                Verify Real Talent
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Replace guesswork and resume inflation by unifying Career DNA, skill badges, and batch governance.
              </p>
            </div>
          </motion.div>

          {/* Right Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl bg-white border border-border p-7 sm:p-9 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between"
          >
            <div className="rounded-2xl bg-[#fafafa] border border-border/80 p-4 space-y-3 mb-8">
              <div className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white border border-border text-xs font-semibold text-text">
                <Plus className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
                Sync Developer Profiles
              </div>

              {integrations.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-border/80"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${item.bg} ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-text">{item.name}</p>
                      <p className="text-[11px] text-text-muted">{item.detail}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.enabled}
                    aria-label={`Toggle ${item.name}`}
                    onClick={() => toggleIntegration(item.id)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                      item.enabled ? 'bg-success' : 'bg-border-strong'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                        item.enabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center px-2">
              <h3 className="text-xl font-bold font-heading text-[#0a0a0c] mb-2">
                Unlock Integrations
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Auto-sync GitHub repositories and LeetCode problem counts directly into every student’s TPO dossier.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
