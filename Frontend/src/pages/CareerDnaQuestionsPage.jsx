import {
  ArrowLeft,
  ArrowRight,
  Send,
  AlertCircle,
  XCircle,
  Dna,
  Clock,
  ChevronRight,
  ShieldCheck,
  Brain
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useCareerDna from "../hooks/useCareerDna";
import QuestionCard from "../components/careerDna/QuestionCard";
import ProgressBar from "../components/ui/ProgressBar";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import LoadingState from "../components/dashboard/LoadingState";
import { AnimatePresence } from "framer-motion";

export default function CareerDnaQuestionsPage() {
  const navigate = useNavigate();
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
    submitting,
    error,
    setAnswer,
    goNext,
    goPrev,
    submit,
  } = useCareerDna();

  const handleQuit = () => {
    if (window.confirm("Abort assessment ritual? High-fidelity neural mappings require full completion.")) {
      navigate("/dashboard/career-dna");
    }
  };

  if (loadingQuestions) return <LoadingState message="Synchronizing industrial mapping questions..." fullScreen />;

  if (questions.length === 0) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col p-6 sm:p-10 animate-in fade-in duration-700">
      <div className="max-w-4xl mx-auto w-full flex flex-col h-full bg-white relative">
        {/* Header - Clinical & High-End */}
        <div className="mb-12 shrink-0">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center border border-brand/5 shadow-sm">
                    <Brain className="w-5 h-5" />
                </div>
                <div>
                    <h1 className="text-[10px] font-bold text-text-dim uppercase tracking-[0.25em] mb-1">Fingerprint Protocol</h1>
                    <p className="text-sm font-bold text-text font-heading tracking-tight">Industrial Pattern Matching — Section 0{Math.floor(currentStep / 5) + 1}</p>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                    <p className="text-[9px] font-bold text-text-muted uppercase tracking-[0.1em] mb-1">Calibration Index</p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold font-tabular text-brand leading-none">{currentStep + 1}</p>
                      <span className="text-[10px] font-bold text-text-dim opacity-30">/</span>
                      <p className="text-sm font-bold font-tabular text-text-dim leading-none">{totalQuestions}</p>
                    </div>
                </div>
                <button onClick={handleQuit} className="p-2.5 rounded-xl hover:bg-danger-light text-text-dim hover:text-danger transition-all group border border-transparent hover:border-danger/10">
                    <XCircle className="w-5 h-5 opacity-40 group-hover:opacity-100" />
                </button>
            </div>
          </div>
          <ProgressBar
            currentStep={currentStep}
            totalSteps={totalQuestions}
            height="h-1"
            className="bg-surface-muted"
          />
        </div>

        {/* Question Area - Strategic Layout */}
        <div className="flex-1 flex flex-col justify-center py-12 max-w-3xl">
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="flex items-center gap-3">
                    <Badge variant="primary" size="sm" className="font-mono text-[9px] uppercase tracking-widest px-3 border-brand/20 bg-brand/5">
                      {currentQuestion.category}
                    </Badge>
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-bold text-text font-heading tracking-tight leading-[1.2] lg:max-w-4xl">
                    {currentQuestion.question}
                </h2>

                <div className="lg:max-w-4xl pt-4">
                    <QuestionCard
                        question={currentQuestion}
                        answer={currentAnswer}
                        onAnswer={setAnswer}
                    />
                </div>
            </div>
        </div>

        {/* Error Handling */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="my-8 p-5 rounded-2xl bg-danger-light border border-danger/10 flex items-start gap-4"
            >
              <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-danger uppercase tracking-wider">Protocol Synchronization Error</p>
                <p className="text-sm font-medium text-danger/80 mt-1">{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation - Premium Control Bar */}
        <div className="shrink-0 mt-16 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
            <Button
                variant="ghost"
                onClick={goPrev}
                disabled={isFirstStep}
                className="text-[11px] font-bold uppercase tracking-[0.15em] text-text-muted hover:bg-surface-muted px-6 h-12"
                icon={ArrowLeft}
            >
                Previous Stage
            </Button>

            <div className="flex items-center gap-8 w-full sm:w-auto">
                <div className="hidden lg:flex items-center gap-3 text-text-dim/40">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encryption Active</span>
                </div>
                {isLastStep ? (
                    <Button
                        onClick={submit}
                        loading={submitting}
                        disabled={!canProceed}
                        icon={Send}
                        size="lg"
                        className="h-14 px-10 text-xs font-bold uppercase tracking-[0.15em] shadow-2xl shadow-brand/20 min-w-[240px]"
                    >
                        {submitting ? "Synthesizing Neural Report..." : "Complete Identification"}
                    </Button>
                ) : (
                    <Button
                        onClick={goNext}
                        disabled={!canProceed}
                        iconRight={ArrowRight}
                        size="lg"
                        className="h-14 px-12 text-xs font-bold uppercase tracking-[0.15em] min-w-[200px]"
                    >
                        Continue
                    </Button>
                )}
            </div>
        </div>

        {/* Backdrop Decorative Elements */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand blur-[120px] opacity-[0.03] pointer-events-none" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand blur-[120px] opacity-[0.03] pointer-events-none" aria-hidden="true" />
      </div>
    </div>
  );
}
