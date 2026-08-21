import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  steps: string[];
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 z-0">
          <div
            className="h-full bg-brand-yellow transition-all duration-300"
            style={{ width: `${((currentStep - 1) / Math.max(steps.length - 1, 1)) * 100}%` }}
          />
        </div>

        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;

          return (
            <div key={stepNumber} className="relative z-10 flex flex-col items-center group">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  isCompleted
                    ? 'bg-green-500 text-white shadow-md'
                    : isCurrent
                    ? 'bg-brand-yellow text-brand-dark shadow-md ring-4 ring-brand-yellow/30'
                    : 'bg-white text-gray-400 border-2 border-gray-200'
                }`}
              >
                {isCompleted ? <Check size={20} strokeWidth={3} /> : stepNumber}
              </div>
              <span
                className={`absolute -bottom-8 w-32 text-center text-xs font-semibold uppercase tracking-wider ${
                  isCurrent ? 'text-brand-dark' : isCompleted ? 'text-green-600' : 'text-gray-400 hidden md:block'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
