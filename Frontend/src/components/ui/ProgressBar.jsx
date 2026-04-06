import { clsx } from 'clsx';
import { Check } from 'lucide-react';

export default function ProgressBar({ currentStep, totalSteps, labels = [] }) {
  const progress = ((currentStep) / totalSteps) * 100;
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < currentStep + 1;
          const isActive = stepNum === currentStep + 1;
          return (
            <div key={i} className="flex flex-col items-center flex-1">
              <div className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300',
                isCompleted && 'bg-primary text-white',
                isActive && 'bg-primary text-white ring-4 ring-primary-100',
                !isCompleted && !isActive && 'bg-surface-tertiary text-text-lighter'
              )}>
                {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
              </div>
              {labels[i] && (
                <span className={clsx(
                  'text-xs mt-1.5 text-center hidden sm:block',
                  (isActive || isCompleted) ? 'text-primary-700 font-medium' : 'text-text-lighter'
                )}>{labels[i]}</span>
              )}
            </div>
          );
        })}
      </div>
      <div className="w-full h-1.5 bg-surface-tertiary rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
