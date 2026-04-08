import { clsx } from 'clsx';
import { Check } from 'lucide-react';

export default function ProgressBar({ currentStep, totalSteps, labels = [] }) {
  const progress = ((currentStep) / totalSteps) * 100;

  return (
    <div className="w-full">
      {/* Step indicators */}
      <div className="flex items-center justify-between mb-3">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < currentStep + 1;
          const isActive = stepNum === currentStep + 1;

          return (
            <div key={i} className="flex flex-col items-center flex-1">
              <div
                className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center',
                  'text-xs font-semibold font-[family-name:var(--font-display)]',
                  'transition-all duration-[var(--duration-slow)] ease-[var(--ease-spring)]',
                  isCompleted && 'bg-accent text-white shadow-sm',
                  isActive && 'bg-accent text-white shadow-sm animate-pulse-ring',
                  !isCompleted &&
                    !isActive &&
                    'bg-surface-tertiary text-text-lighter'
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
              </div>
              {labels[i] && (
                <span
                  className={clsx(
                    'text-xs mt-2 text-center hidden sm:block',
                    'transition-colors duration-[var(--duration-base)]',
                    isActive || isCompleted
                      ? 'text-primary-700 font-medium'
                      : 'text-text-lighter'
                  )}
                >
                  {labels[i]}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress track */}
      <div className="w-full h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-primary-400 rounded-full transition-all duration-[600ms] ease-[var(--ease-out)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
