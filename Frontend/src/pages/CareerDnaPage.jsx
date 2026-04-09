import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import useCareerDna from '../hooks/useCareerDna';
import QuestionCard from '../components/careerDna/QuestionCard';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import { AlertCircle } from 'lucide-react';

export default function CareerDnaPage() {
  const {
    questions,
    loadingQuestions,
    currentStep,
    currentQuestion,
    currentAnswer,
    totalQuestions,
    isFirstStep,
    isLastStep,
    canProceed,
    progress,
    submitting,
    error,
    setAnswer,
    goNext,
    goPrev,
    submit,
  } = useCareerDna();

  if (loadingQuestions) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
           className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full mb-4"
        />
        <h2 className="text-xl font-bold font-[family-name:var(--font-display)] text-text">Loading Assessment</h2>
        <p className="text-text-lighter text-sm font-[family-name:var(--font-mono)] text-center mt-2">
           Initializing dynamic AI question generation...<br/>
           This may take up to 6 seconds.
        </p>
      </div>
    );
  }

  if (questions.length === 0) return null;

  return (
    <div className="h-[calc(100vh-80px)] bg-bg overflow-hidden flex flex-col">
      <div className="max-w-2xl mx-auto w-full px-4 py-6 flex flex-col h-full">
        {/* Header and Progress */}
        <div className="mb-6 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-[family-name:var(--font-mono)] text-text-light text-xs tracking-widest uppercase">
              Career DNA Mapping
            </h1>
            <div className="px-2.5 py-0.5 bg-surface-secondary border border-border rounded-full text-[10px] font-[family-name:var(--font-mono)] text-text-lighter">
              Phase {currentStep + 1} / {totalQuestions}
            </div>
          </div>
          <ProgressBar currentStep={currentStep} totalSteps={totalQuestions} height="h-0.5" />
        </div>

        {/* Central Question Area */}
        <div className="flex-1 flex flex-col justify-center min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex-1 flex flex-col justify-center"
            >
              <p className="text-accent text-[10px] mb-2 uppercase tracking-widest font-[family-name:var(--font-mono)]">
                {currentQuestion.category}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-text font-[family-name:var(--font-display)] mb-6 tracking-tight leading-snug">
                {currentQuestion.question}
              </h2>
              
              <div className="max-w-2xl">
                <QuestionCard
                  question={currentQuestion}
                  answer={currentAnswer}
                  onAnswer={setAnswer}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-2.5 rounded-[var(--radius-md)] bg-error-subtle border border-red-200 flex items-start gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-error shrink-0 mt-0.5" />
            <span className="text-xs text-red-700">{error}</span>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="shrink-0 mt-6 pt-4 border-t border-border flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={goPrev}
            disabled={isFirstStep}
            icon={ArrowLeft}
            className="text-text-light text-sm py-1.5 px-3"
          >
            Back
          </Button>
          
          {isLastStep ? (
            <Button
              onClick={submit}
              loading={submitting}
              disabled={!canProceed}
              icon={Send}
              className="py-1.5 px-4 text-sm"
            >
              Finalize
            </Button>
          ) : (
            <div className="flex items-center gap-3">
               <span className="text-[10px] text-text-lighter font-[family-name:var(--font-mono)] hidden sm:inline-block">/ PRESS NEXT TO CONTINUE</span>
               <Button
                 onClick={goNext}
                 disabled={!canProceed}
                 iconRight={ArrowRight}
                 variant={canProceed ? "primary" : "secondary"}
                 className="py-1.5 px-4 text-sm"
               >
                 Next
               </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
