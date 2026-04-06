import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import careerDnaQuestions, { totalQuestions } from '../data/careerDnaQuestions';

export default function useCareerDna() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { api } = useAuth();
  const navigate = useNavigate();

  const currentQuestion = careerDnaQuestions[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalQuestions - 1;
  const currentAnswer = answers[currentQuestion.id];

  const canProceed = () => {
    if (!currentAnswer) return false;
    if (currentQuestion.type === 'text' && currentAnswer.trim().length < 3) return false;
    return true;
  };

  const setAnswer = useCallback((value) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  }, [currentQuestion.id]);

  const goNext = useCallback(() => { if (currentStep < totalQuestions - 1) setCurrentStep((s) => s + 1); }, [currentStep]);
  const goPrev = useCallback(() => { if (currentStep > 0) setCurrentStep((s) => s - 1); }, [currentStep]);

  const submit = useCallback(async () => {
    setSubmitting(true); setError('');
    try {
      const formatted = careerDnaQuestions.map((q) => ({
        questionId: q.id, category: q.category, question: q.question, type: q.type, answer: answers[q.id],
      }));
      await api.post('/career-dna/submit', { answers: formatted });
      navigate('/career-dna/report');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit. Please try again.');
    } finally { setSubmitting(false); }
  }, [answers, api, navigate]);

  return {
    currentStep, currentQuestion, currentAnswer, answers, totalQuestions,
    isFirstStep, isLastStep, canProceed: canProceed(),
    progress: Object.keys(answers).length, submitting, error,
    setAnswer, goNext, goPrev, submit,
  };
}
