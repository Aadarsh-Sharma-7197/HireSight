import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export default function QuestionCard({ question, answer, onAnswer }) {
  if (question.type === 'single') return <SingleChoice question={question} answer={answer} onAnswer={onAnswer} />;
  if (question.type === 'scale') return <ScaleRating question={question} answer={answer} onAnswer={onAnswer} />;
  if (question.type === 'text') return <TextInput question={question} answer={answer} onAnswer={onAnswer} />;
  return null;
}

function SingleChoice({ question, answer, onAnswer }) {
  return (
    <div className="space-y-3">
      {question.options.map((opt, i) => (
        <motion.button key={opt.value} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
          onClick={() => onAnswer(opt.value)}
          className={clsx(
            'w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:border-primary-300 hover:bg-primary-50/50',
            answer === opt.value ? 'border-primary bg-primary-50 shadow-sm' : 'border-border bg-surface'
          )}>
          <div className="flex items-center gap-3">
            <div className={clsx('w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all',
              answer === opt.value ? 'border-primary bg-primary' : 'border-gray-300')}>
              {answer === opt.value && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
            <span className={clsx('text-sm font-medium', answer === opt.value ? 'text-primary-800' : 'text-text')}>{opt.label}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function ScaleRating({ question, answer, onAnswer }) {
  return (
    <div>
      <div className="flex justify-between mb-3">
        <span className="text-xs text-text-lighter">{question.scaleLabels[1]}</span>
        <span className="text-xs text-text-lighter">{question.scaleLabels[5]}</span>
      </div>
      <div className="flex gap-3 justify-center">
        {[1, 2, 3, 4, 5].map((v) => (
          <motion.button key={v} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => onAnswer(v)}
            className={clsx('w-14 h-14 rounded-xl font-semibold text-lg transition-all duration-200 cursor-pointer border-2',
              answer === v ? 'bg-primary text-white border-primary shadow-md' : 'bg-surface border-border text-text-light hover:border-primary-300 hover:bg-primary-50')}>
            {v}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function TextInput({ question, answer, onAnswer }) {
  return (
    <textarea value={answer || ''} onChange={(e) => onAnswer(e.target.value)} placeholder={question.placeholder || 'Type your answer here...'} rows={4}
      className="w-full px-4 py-3 rounded-xl border-2 border-border text-sm text-text placeholder:text-text-lighter focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary hover:border-primary-300 transition-all duration-200 resize-none" />
  );
}
