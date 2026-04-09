// src/components/curriculum/CurriculumInsightView.jsx
import { motion } from 'framer-motion';
import { Target, Lightbulb, AlertTriangle, RotateCcw, GraduationCap } from 'lucide-react';
import SubjectCard from './SubjectCard';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Card from '../ui/Card';

const PRIORITY_ORDER = { Critical: 0, High: 1, Medium: 2, Low: 3 };

export default function CurriculumInsightView({ insight, isStale, onRegenerate, generating }) {
  const { analysis, university, course, branch, year, targetCareer } = insight;

  const sortedSubjects = [...(analysis?.focusSubjects || [])].sort(
    (a, b) =>
      (PRIORITY_ORDER[a.priorityLevel] ?? 4) - (PRIORITY_ORDER[b.priorityLevel] ?? 4)
  );

  const criticalCount = sortedSubjects.filter((s) => s.priorityLevel === 'Critical').length;
  const highCount = sortedSubjects.filter((s) => s.priorityLevel === 'High').length;
  const avgScore = sortedSubjects.length
    ? (sortedSubjects.reduce((sum, s) => sum + (s.relevanceScore || 0), 0) / sortedSubjects.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      {/* Stale banner */}
      {isStale && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3"
        >
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <p className="text-sm text-amber-800 flex-1">
            The curriculum has been updated by your admin. Regenerate to get the latest insights.
          </p>
          <Button
            variant="outline"
            size="sm"
            icon={RotateCcw}
            loading={generating}
            onClick={onRegenerate}
          >
            Refresh
          </Button>
        </motion.div>
      )}

      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary to-primary-700 rounded-2xl p-6 text-white shadow-lg"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <GraduationCap className="w-5 h-5 text-primary-200" />
              <span className="text-primary-100 text-sm font-medium">
                {university} · {course} · {branch} · Year {year}
              </span>
            </div>
            <h2 className="text-xl font-bold mt-2">Curriculum Focus Report</h2>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-primary-100 text-sm">Career target:</span>
              <span className="bg-white/20 text-white text-sm font-semibold px-3 py-0.5 rounded-full">
                {targetCareer}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/15 rounded-xl px-4 py-3 text-center">
              <p className="text-2xl font-bold">{avgScore}</p>
              <p className="text-xs text-primary-100 mt-0.5">Avg relevance</p>
            </div>
            <div className="bg-white/15 rounded-xl px-4 py-3 text-center">
              <p className="text-2xl font-bold">{criticalCount}</p>
              <p className="text-xs text-primary-100 mt-0.5">Critical subjects</p>
            </div>
          </div>
        </div>

        {/* Summary */}
        {analysis?.summary && (
          <div className="bg-white/10 backdrop-blur rounded-xl p-4 mt-4">
            <p className="text-sm text-primary-50 leading-relaxed">{analysis.summary}</p>
          </div>
        )}
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Critical', count: criticalCount, color: 'text-red-600 bg-red-50 border-red-200' },
          { label: 'High', count: highCount, color: 'text-amber-600 bg-amber-50 border-amber-200' },
          { label: 'Medium', count: sortedSubjects.filter(s => s.priorityLevel === 'Medium').length, color: 'text-blue-600 bg-blue-50 border-blue-200' },
          { label: 'Low', count: sortedSubjects.filter(s => s.priorityLevel === 'Low').length, color: 'text-gray-600 bg-gray-50 border-gray-200' },
        ].map(({ label, count, color }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`border rounded-xl p-3 text-center ${color}`}
          >
            <p className="text-2xl font-bold">{count}</p>
            <p className="text-xs font-medium mt-0.5">{label} priority</p>
          </motion.div>
        ))}
      </div>

      {/* Subject cards */}
      <div>
        <h3 className="text-base font-semibold text-text mb-3 flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          Subject-by-Subject Breakdown
          <span className="text-xs font-normal text-text-lighter ml-1">
            (sorted by career relevance)
          </span>
        </h3>
        <div className="space-y-2.5">
          {sortedSubjects.map((subject, i) => (
            <SubjectCard key={subject.subjectName + i} subject={subject} index={i} />
          ))}
        </div>
      </div>

      {/* General advice */}
      {analysis?.generalAdvice && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-primary/20 bg-primary-50/50">
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Lightbulb className="w-4.5 h-4.5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1 text-sm">Strategic Advice for This Year</h4>
                <p className="text-sm text-text-light leading-relaxed">{analysis.generalAdvice}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Quick wins */}
      {analysis?.quickWins?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h4 className="font-semibold text-text mb-3 flex items-center gap-2 text-sm">
              ⚡ Quick Wins — Act on These Now
            </h4>
            <div className="space-y-2.5">
              {analysis.quickWins.map((tip, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.07 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-surface-secondary"
                >
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-text leading-relaxed">{tip}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Regenerate button */}
      <div className="flex justify-end pt-2">
        <Button
          variant="outline"
          size="sm"
          icon={RotateCcw}
          loading={generating}
          onClick={onRegenerate}
        >
          Regenerate Insight
        </Button>
      </div>
    </div>
  );
}