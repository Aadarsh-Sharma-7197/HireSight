// src/pages/CurriculumInsightPage.jsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpenCheck, Loader2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useCurriculum } from '../hooks/useCurriculum';
import CurriculumSelectForm from '../components/curriculum/CurriculumSelectForm';
import CurriculumInsightView from '../components/curriculum/CurriculumInsightView';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function CurriculumInsightPage() {
  const {
    options, insight, isStale,
    loading, generating, error,
    fetchOptions, fetchInsight, generateInsight, setError,
  } = useCurriculum();

  const [formOpen, setFormOpen] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    fetchOptions();
    fetchInsight();
  }, []);

  // Once we know there's no existing insight, open the form automatically
  useEffect(() => {
    if (!loading && !insight) {
      setFormOpen(true);
    }
  }, [loading, insight]);

  const handleGenerate = async (selection) => {
    setFormError('');
    try {
      await generateInsight(selection);
      setFormOpen(false);
    } catch (err) {
      setFormError(err.message);
    }
  };

  const handleRegenerate = () => {
    setFormOpen(true);
  };

  // ── Loading state ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center">
          <Loader2 className="w-7 h-7 text-primary animate-spin" />
        </div>
        <p className="text-sm font-medium text-text-light">Loading curriculum data…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpenCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">Curriculum Insight</h1>
            <p className="text-sm text-text-light mt-0.5">
              Discover which subjects to prioritise for your career path
            </p>
          </div>
        </div>
      </motion.div>

      {/* API / fetch error */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4"
        >
          <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-red-800">{error}</p>
            {error.includes('Career DNA') && (
              <a href="/career-dna" className="text-sm text-primary font-medium underline mt-1 inline-block">
                Complete Career DNA →
              </a>
            )}
          </div>
          <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 text-xs cursor-pointer">✕</button>
        </motion.div>
      )}

      {/* Selection form card */}
      <AnimatePresence>
        {(formOpen || !insight) && options && (
          <motion.div
            key="form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-semibold text-text">
                    {insight ? 'Update your selection' : 'Tell us about your curriculum'}
                  </h2>
                  <p className="text-sm text-text-light mt-0.5">
                    Select your university, course, branch, and year to get AI-powered focus recommendations.
                  </p>
                </div>
                {insight && (
                  <button
                    onClick={() => setFormOpen(false)}
                    className="text-text-lighter hover:text-text transition-colors cursor-pointer p-1"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                )}
              </div>

              {formError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">
                  <AlertCircle className="w-3.5 h-3.5 text-error shrink-0" />
                  <p className="text-xs text-red-800">{formError}</p>
                </div>
              )}

              <CurriculumSelectForm
                options={options}
                onSubmit={handleGenerate}
                generating={generating}
                existingInsight={insight}
              />
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generating state (full-page overlay style) */}
      {generating && !insight && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 gap-5"
        >
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center">
              <BookOpenCheck className="w-9 h-9 text-primary" />
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-text">Analysing your curriculum…</p>
            <p className="text-sm text-text-light mt-1 max-w-xs">
              AI is mapping your subjects to your career DNA. This runs only once and is cached.
            </p>
          </div>
        </motion.div>
      )}

      {/* Show collapse form toggle when insight exists and form is closed */}
      {insight && !formOpen && !generating && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronDown}
            onClick={() => setFormOpen(true)}
          >
            Change selection
          </Button>
        </div>
      )}

      {/* Insight view */}
      <AnimatePresence>
        {insight && !generating && (
          <motion.div
            key="insight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <CurriculumInsightView
              insight={insight}
              isStale={isStale}
              onRegenerate={handleRegenerate}
              generating={generating}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state when no insight and no options (API down) */}
      {!insight && !generating && !options && !loading && (
        <Card className="text-center py-12">
          <AlertCircle className="w-10 h-10 text-text-lighter mx-auto mb-3" />
          <p className="font-medium text-text">Could not load curriculum options</p>
          <p className="text-sm text-text-light mt-1 mb-4">
            Please check your connection or try refreshing.
          </p>
          <Button variant="outline" onClick={() => { fetchOptions(); fetchInsight(); }}>
            Retry
          </Button>
        </Card>
      )}
    </div>
  );
}