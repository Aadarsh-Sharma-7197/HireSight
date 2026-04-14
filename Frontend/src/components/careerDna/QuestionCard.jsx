import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuestionCard({ question, answer, onAnswer }) {
  return (
    <div className="w-full">
      {question.type === 'single' && <SingleChoice question={question} answer={answer} onAnswer={onAnswer} />}
      {question.type === 'scale' && <ScaleRating question={question} answer={answer} onAnswer={onAnswer} />}
      {question.type === 'text' && <TextInput question={question} answer={answer} onAnswer={onAnswer} />}
    </div>
  );
}

function SingleChoice({ question, answer, onAnswer }) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  return (
    <div className="grid gap-3">
      {question.options.map((opt, i) => {
        const optionLetter = letters[i];
        const optionValue = typeof opt === 'string' ? opt : (opt.value || optionLetter);
        const optionLabel = typeof opt === 'string' ? opt : (opt.label || opt);
        const isActive = answer === optionValue;

        return (
          <motion.button
            key={optionValue}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onAnswer(optionValue)}
            className={clsx(
              'group w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 relative overflow-hidden',
              isActive 
                ? 'bg-brand/5 border-brand ring-1 ring-brand' 
                : 'bg-white border-border hover:border-brand-hover hover:bg-bg'
            )}
          >
            <div className={clsx(
              "w-8 h-8 flex items-center justify-center shrink-0 rounded-lg font-bold text-xs border transition-all",
              isActive ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20' : 'text-text-dim border-border bg-bg group-hover:border-brand/40'
            )}>
              {optionLetter}
            </div>
            <span className={clsx("text-sm font-semibold transition-colors", isActive ? 'text-text' : 'text-text-muted group-hover:text-text')}>
              {optionLabel}
            </span>
            {isActive && (
                <div className="absolute top-0 right-0 p-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                </div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

function ScaleRating({ question, answer, onAnswer }) {
  return (
    <div className="py-4">
      <div className="flex gap-2 justify-between mb-8">
        {[1, 2, 3, 4, 5].map((v) => {
          const isActive = answer === v;
          return (
            <motion.button
              key={v}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAnswer(v)}
              className={clsx(
                'flex-1 h-14 rounded-xl font-bold text-lg border transition-all relative group',
                isActive
                  ? 'bg-brand text-white border-brand shadow-xl shadow-brand/20'
                  : 'bg-white border-border text-text-muted hover:border-brand/40 hover:text-brand hover:bg-bg'
              )}
            >
              {v}
              {isActive && (
                <div className="absolute -bottom-6 inset-x-0 flex justify-center">
                    <div className="w-1 h-1 rounded-full bg-brand" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
      <div className="flex justify-between px-2">
        <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest bg-bg border border-border px-2.5 py-1 rounded">
          {question.scaleLabels[1]}
        </span>
        <span className="text-[10px] font-bold text-text-dim uppercase tracking-widest bg-bg border border-border px-2.5 py-1 rounded">
          {question.scaleLabels[5]}
        </span>
      </div>
    </div>
  );
}

function TextInput({ question, answer, onAnswer }) {
  return (
    <div className="space-y-4">
        <div className="relative">
            <textarea
              value={answer || ''}
              onChange={(e) => onAnswer(e.target.value)}
              placeholder={question.placeholder || 'Initiate professional perspective...'}
              rows={4}
              className={clsx(
                'w-full p-4 border border-border bg-white rounded-xl',
                'text-sm text-text font-medium leading-relaxed',
                'placeholder:text-text-dim placeholder:italic',
                'focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/5',
                'transition-all duration-300 resize-none'
              )}
            />
            {answer?.length > 0 && (
                <div className="absolute bottom-3 right-3 text-[9px] font-bold text-brand uppercase tracking-widest animate-in fade-in">
                    Signal Captured
                </div>
            )}
        </div>
    </div>
  );
}
