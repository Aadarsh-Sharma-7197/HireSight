import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export default function QuestionCard({ question, answer, onAnswer }) {
  if (question.type === 'single')
    return (
      <SingleChoice question={question} answer={answer} onAnswer={onAnswer} />
    );
  if (question.type === 'scale')
    return (
      <ScaleRating question={question} answer={answer} onAnswer={onAnswer} />
    );
  if (question.type === 'text')
    return (
      <TextInput question={question} answer={answer} onAnswer={onAnswer} />
    );
  return null;
}

function SingleChoice({ question, answer, onAnswer }) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="space-y-3">
      {question.options.map((opt, i) => {
        const optionLetter = letters[i];
        // Handle cases where AI returns a string instead of an object, or omits value
        const optionValue = typeof opt === 'string' ? opt : (opt.value || optionLetter);
        const optionLabel = typeof opt === 'string' ? opt : (opt.label || opt);

        return (
          <motion.button
            key={optionValue}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onAnswer(optionValue)}
            className={clsx(
              'w-full text-left px-4 py-3 border border-border/40 rounded-[var(--radius-md)] flex items-center gap-4',
              'transition-all duration-300 ease-out cursor-pointer relative overflow-hidden',
              answer === optionValue
                ? 'bg-surface-secondary border-accent/30 text-accent font-medium'
                : 'bg-transparent text-text-light hover:text-text hover:bg-surface-secondary/50 hover:border-border'
            )}
          >
            <div className={clsx(
              "w-6 h-6 flex items-center justify-center shrink-0 rounded font-[family-name:var(--font-mono)] text-xs border border-text/10 transition-colors",
              answer === optionValue ? 'bg-accent text-white border-accent' : 'text-text-lighter bg-surface group-hover:border-text/30'
            )}>
              {optionLetter}
            </div>
            <span className="text-sm md:text-base leading-snug">
              {optionLabel}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function ScaleRating({ question, answer, onAnswer }) {
  return (
    <div>
      <div className="flex justify-between mb-4 px-1">
        <span className="text-xs text-text-lighter font-medium">
          {question.scaleLabels[1]}
        </span>
        <span className="text-xs text-text-lighter font-medium">
          {question.scaleLabels[5]}
        </span>
      </div>
      <div className="flex gap-3 justify-center">
        {[1, 2, 3, 4, 5].map((v) => (
          <motion.button
            key={v}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAnswer(v)}
            className={clsx(
              'flex-1 h-12 rounded-sm font-medium text-sm border-b-2',
              'font-[family-name:var(--font-mono)]',
              'transition-all duration-300 ease-out cursor-pointer',
              answer === v
                ? 'bg-surface-secondary text-text border-text'
                : 'bg-surface border-transparent text-text-lighter hover:border-text/20 hover:text-text hover:bg-surface-secondary/30'
            )}
          >
            {v}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function TextInput({ question, answer, onAnswer }) {
  return (
    <textarea
      value={answer || ''}
      onChange={(e) => onAnswer(e.target.value)}
      placeholder={question.placeholder || 'Type your perspective...'}
      rows={4}
      className={clsx(
        'w-full px-4 py-3 border-b-2 border-border bg-transparent',
        'text-sm text-text font-[family-name:var(--font-body)]',
        'placeholder:text-text-lighter',
        'focus:outline-none focus:border-text',
        'transition-all duration-300 ease-out',
        'resize-none'
      )}
    />
  );
}
