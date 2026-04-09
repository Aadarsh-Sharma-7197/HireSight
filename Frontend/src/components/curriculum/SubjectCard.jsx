// src/components/curriculum/SubjectCard.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2, MinusCircle, Tag } from 'lucide-react';
import Badge from '../ui/Badge';
import { clsx } from 'clsx';

const PRIORITY_CONFIG = {
  Critical: {
    badge: 'error',
    bar: 'bg-red-500',
    bg: 'bg-red-50 border-red-200',
    label: '🔥 Critical',
    dot: 'bg-red-500',
  },
  High: {
    badge: 'warning',
    bar: 'bg-amber-500',
    bg: 'bg-amber-50 border-amber-200',
    label: '⚡ High',
    dot: 'bg-amber-500',
  },
  Medium: {
    badge: 'info',
    bar: 'bg-blue-500',
    bg: 'bg-blue-50 border-blue-200',
    label: '📘 Medium',
    dot: 'bg-blue-500',
  },
  Low: {
    badge: 'neutral',
    bar: 'bg-gray-400',
    bg: 'bg-gray-50 border-gray-200',
    label: '📎 Low',
    dot: 'bg-gray-400',
  },
};

export default function SubjectCard({ subject, index }) {
  const [expanded, setExpanded] = useState(subject.priorityLevel === 'Critical');
  const config = PRIORITY_CONFIG[subject.priorityLevel] || PRIORITY_CONFIG.Medium;
  const score = subject.relevanceScore || 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className={clsx(
        'rounded-xl border overflow-hidden transition-shadow duration-200',
        expanded ? 'shadow-md' : 'shadow-sm hover:shadow-md',
        config.bg
      )}
    >
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-5 py-4 flex items-center gap-4 cursor-pointer"
      >
        {/* Relevance score ring */}
        <div className="relative shrink-0">
          <svg viewBox="0 0 40 40" className="w-10 h-10 -rotate-90">
            <circle cx="20" cy="20" r="16" fill="none" stroke="#e5e7eb" strokeWidth="4" />
            <circle
              cx="20" cy="20" r="16" fill="none"
              stroke={score >= 8 ? '#ef4444' : score >= 6 ? '#f59e0b' : score >= 4 ? '#3b82f6' : '#9ca3af'}
              strokeWidth="4"
              strokeDasharray={`${(score / 10) * 100.5} 100.5`}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-text">
            {score}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-text text-sm leading-tight truncate">
                {subject.subjectName}
              </p>
              {subject.subjectCode && (
                <p className="text-xs text-text-lighter mt-0.5">{subject.subjectCode}</p>
              )}
            </div>
            <Badge variant={config.badge} className="shrink-0 text-[11px]">
              {config.label}
            </Badge>
          </div>
          {/* Relevance bar */}
          <div className="mt-2 h-1 bg-black/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score * 10}%` }}
              transition={{ delay: index * 0.06 + 0.2, duration: 0.6, ease: 'easeOut' }}
              className={clsx('h-full rounded-full', config.bar)}
            />
          </div>
        </div>

        <ChevronDown
          className={clsx(
            'w-4 h-4 text-text-lighter shrink-0 transition-transform duration-300',
            expanded && 'rotate-180'
          )}
        />
      </button>

      {/* Expanded content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-4 border-t border-black/5 pt-4">
              {/* Reason */}
              {subject.reason && (
                <p className="text-sm text-text-light leading-relaxed">{subject.reason}</p>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Focus topics */}
                {subject.focusTopics?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
                        Focus on
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {subject.focusTopics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                          <span className="text-xs text-text leading-relaxed">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Skip/de-prioritise topics */}
                {subject.skipTopics?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <MinusCircle className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Can skim
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {subject.skipTopics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0 mt-1.5" />
                          <span className="text-xs text-text-lighter line-through leading-relaxed">
                            {topic}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}