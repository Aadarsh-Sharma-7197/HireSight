import {
  ArrowLeft,
  ArrowRight,
  Send,
  AlertCircle,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useCareerDna from "../hooks/useCareerDna";
import QuestionCard from "../components/careerDna/QuestionCard";
import ProgressBar from "../components/ui/ProgressBar";
import Button from "../components/ui/Button";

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
    if (
      window.confirm(
        "Are you sure you want to quit? Your progress will be lost.",
      )
    ) {
      navigate("/dashboard/career-dna");
    }
  };

  if (loadingQuestions) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full mb-4 animate-spin" />
        <h2 className="text-xl font-bold font-display text-text">
          Preparing Questions
        </h2>
        <p className="text-text-lighter text-sm font-mono text-center mt-2">
          Creating simple and personalized Career DNA questions for you...
        </p>
      </div>
    );
  }

  if (questions.length === 0) return null;

  return (
    <div className="h-[calc(100vh-80px)] bg-bg overflow-hidden flex flex-col">
      <div className="max-w-2xl mx-auto w-full px-4 py-6 flex flex-col h-full">
        <div className="mb-6 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-mono text-text-light text-xs tracking-widest uppercase">
              Career DNA Assessment
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={handleQuit}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-error hover:text-error/80 transition-colors"
              >
                <XCircle className="w-3.5 h-3.5" />
                Quit
              </button>
              <div className="px-2.5 py-0.5 bg-surface-secondary border border-border rounded-full text-[10px] font-mono text-text-lighter">
                Question {currentStep + 1} / {totalQuestions}
              </div>
            </div>
          </div>
          <ProgressBar
            currentStep={currentStep}
            totalSteps={totalQuestions}
            height="h-0.5"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center min-h-0">
          <div className="w-full flex-1 flex flex-col justify-center">
            <p className="text-accent text-[10px] mb-2 uppercase tracking-widest font-mono">
              {currentQuestion.category}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-text font-display mb-6 tracking-tight leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="max-w-2xl">
              <QuestionCard
                question={currentQuestion}
                answer={currentAnswer}
                onAnswer={setAnswer}
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-2.5 rounded-md bg-error-subtle border border-red-200 flex items-start gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-error shrink-0 mt-0.5" />
            <span className="text-xs text-red-700">{error}</span>
          </div>
        )}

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
              {submitting ? "Generating Report..." : "Generate Report"}
            </Button>
          ) : (
            <div className="flex items-center gap-3">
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
