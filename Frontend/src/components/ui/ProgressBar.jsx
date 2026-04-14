import { clsx } from 'clsx';
import { Check } from 'lucide-react';

/**
 * Premium SaaS ProgressBar — clean step indicators with smooth transitions.
 */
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
                  'text-xs font-semibold',
                  'transition-all duration-300 ease-out',
                  isCompleted && 'bg-brand text-white shadow-sm',
                  isActive && 'bg-brand text-white shadow-sm ring-4 ring-brand/15',
                  !isCompleted && !isActive && 'bg-surface-muted text-text-dim border border-border'
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" aria-hidden="true" /> : stepNum}
              </div>
              {labels[i] && (
                <span
                  className={clsx(
                    'text-xs mt-2 text-center hidden sm:block',
                    'transition-colors duration-200',
                    isActive || isCompleted
                      ? 'text-brand font-medium'
                      : 'text-text-dim'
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
      <div className="w-full h-1.5 bg-surface-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-brand rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
