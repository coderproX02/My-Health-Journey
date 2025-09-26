import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface ProgressIndicatorProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  totalSteps,
  currentStep,
  className = ''
}) => {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      {Array.from({ length: totalSteps }, (_, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;
        
        return (
          <React.Fragment key={stepNumber}>
            <motion.div
              className={`
                flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold
                transition-all duration-300 ease-in-out
                ${isCompleted 
                  ? 'bg-accent-500 text-white' 
                  : isCurrent 
                    ? 'bg-primary-500 text-white ring-2 ring-primary-200' 
                    : 'bg-neutral-200 text-neutral-500'
                }
              `}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              {isCompleted ? (
                <Check className="w-4 h-4" />
              ) : (
                stepNumber
              )}
            </motion.div>
            
            {stepNumber < totalSteps && (
              <motion.div
                className={`
                  h-0.5 w-8 transition-all duration-300 ease-in-out
                  ${isCompleted 
                    ? 'bg-accent-500' 
                    : 'bg-neutral-200'
                  }
                `}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: index * 0.1 + 0.2 }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ProgressIndicator;