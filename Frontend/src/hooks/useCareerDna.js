import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function useCareerDna() {
  const [questions, setQuestions] = useState([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { api } = useAuth();
  const navigate = useNavigate();

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalQuestions - 1;

  useEffect(() => {
    let mounted = true;
    const fetchQuestions = async () => {
      try {
        const { data } = await api.get('/career-dna/questions');
        if (mounted) setQuestions(data.questions || []);
      } catch (err) {
        if (mounted) setError('Failed to load questions.');
      } finally {
        if (mounted) setLoadingQuestions(false);
      }
    };
    fetchQuestions();
    return () => { mounted = false; };
  }, [api]);
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const canProceed = () => {
    if (!currentQuestion) return false;
    if (!currentAnswer) return false;
    if (currentQuestion.type === 'text' && currentAnswer.trim().length < 3) return false;
    return true;
  };

  const setAnswer = useCallback((value) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  }, [currentQuestion?.id]);

  const goNext = useCallback(() => { if (currentStep < totalQuestions - 1) setCurrentStep((s) => s + 1); }, [currentStep, totalQuestions]);
  const goPrev = useCallback(() => { if (currentStep > 0) setCurrentStep((s) => s - 1); }, [currentStep]);

  const submit = useCallback(async () => {
    setSubmitting(true); setError('');
    try {
      const formatted = questions.map((q) => ({
        questionId: q.id, category: q.category, question: q.question, type: q.type, answer: answers[q.id],
      }));
      await api.post('/career-dna/submit', { answers: formatted });
      navigate('/dashboard/career-dna/report');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit. Please try again.');
    } finally { setSubmitting(false); }
  }, [answers, questions, api, navigate]);

  return {
    questions, loadingQuestions,
    currentStep, currentQuestion, currentAnswer, answers, totalQuestions,
    isFirstStep, isLastStep, canProceed: canProceed(),
    progress: Object.keys(answers).length, submitting, error,
    setAnswer, goNext, goPrev, submit,
  };
}
