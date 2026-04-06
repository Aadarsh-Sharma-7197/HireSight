import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import useCareerDna from '../hooks/useCareerDna';
import QuestionCard from '../components/careerDna/QuestionCard';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';

export default function CareerDnaPage() {
  const {
    currentStep, currentQuestion, currentAnswer, totalQuestions,
    isFirstStep, isLastStep, canProceed, progress,
    submitting, error, setAnswer, goNext, goPrev, submit,
  } = useCareerDna();

  return (
    <div className="min-h-screen bg-surface-secondary">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200 mb-4">
            <span className="text-lg">🧬</span>
            <span className="text-xs font-semibold text-primary-700">Career DNA Assessment</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">Discover Your Career DNA</h1>
          <p className="text-text-light mt-2">Answer honestly — there are no right or wrong answers.</p>
        </div>

        <div className="mb-8">
          <ProgressBar currentStep={currentStep} totalSteps={totalQuestions} />
          <div className="flex justify-between mt-2 text-xs text-text-lighter">
            <span>Question {currentStep + 1} of {totalQuestions}</span>
            <span className="font-medium text-primary">{currentQuestion.category}</span>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-border shadow-sm p-6 sm:p-8 mb-6">
          <AnimatePresence mode="wait">
            <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              <h2 className="text-lg font-semibold text-text mb-6 leading-relaxed">{currentQuestion.question}</h2>
              <QuestionCard question={currentQuestion} answer={currentAnswer} onAnswer={setAnswer} />
            </motion.div>
          </AnimatePresence>
        </div>

        {error && <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">{error}</div>}

        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={goPrev} disabled={isFirstStep} icon={ArrowLeft}>Back</Button>
          {isLastStep ? (
            <Button onClick={submit} loading={submitting} disabled={!canProceed} icon={Send}>Generate My Career DNA</Button>
          ) : (
            <Button onClick={goNext} disabled={!canProceed} iconRight={ArrowRight}>Continue</Button>
          )}
        </div>

        <div className="flex justify-center gap-1.5 mt-8">
          {Array.from({ length: totalQuestions }, (_, i) => (
            <div key={i} className={`h-2 rounded-full transition-all duration-200 ${i === currentStep ? 'bg-primary w-6' : i < progress ? 'bg-primary-300 w-2' : 'bg-gray-200 w-2'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
