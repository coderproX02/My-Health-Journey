import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Button, Layout, ProgressIndicator } from '../components';
import { UserLevel } from '../types';

interface LevelAssessmentScreenProps {
  onNext: (level: UserLevel) => void;
  onBack: () => void;
}

const LevelAssessmentScreen: React.FC<LevelAssessmentScreenProps> = ({ onNext, onBack }) => {
  const [selectedLevel, setSelectedLevel] = useState<UserLevel | null>(null);

  const levels: UserLevel[] = [
    {
      id: 'beginner',
      title: 'Complete Beginner',
      description: 'Just starting my English journey',
      level: 0
    },
    {
      id: 'elementary',
      title: 'Elementary',
      description: 'Know few words & phrases',
      level: 1
    },
    {
      id: 'pre-intermediate',
      title: 'Pre-Intermediate',
      description: 'Can follow simple conversations',
      level: 2
    },
    {
      id: 'intermediate',
      title: 'Intermediate',
      description: 'Can talk but sometimes fumble',
      level: 3
    },
    {
      id: 'upper-intermediate',
      title: 'Upper-Intermediate',
      description: 'Can speak but grammar needs work',
      level: 4
    },
    {
      id: 'advanced',
      title: 'Advanced',
      description: 'Fluent but want to sound even better',
      level: 5
    }
  ];

  const handleLevelSelect = (level: UserLevel) => {
    setSelectedLevel(level);
  };

  const handleNext = () => {
    if (selectedLevel) {
      onNext(selectedLevel);
    }
  };

  const getProgressDots = (level: number) => {
    return Array.from({ length: 6 }, (_, index) => (
      <div
        key={index}
        className={`
          w-2 h-2 rounded-full transition-all duration-300
          ${index <= level 
            ? 'bg-primary-500' 
            : 'bg-neutral-200'
          }
        `}
      />
    ));
  };

  return (
    <Layout showProgress currentStep={2} totalSteps={5}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ProgressIndicator totalSteps={5} currentStep={2} className="mb-8" />
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            How would you describe your current English level?
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Be honest - this helps us create the perfect learning path for you
          </p>
        </motion.div>

        {/* Levels list */}
        <motion.div
          className="space-y-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {levels.map((level, index) => (
            <motion.div
              key={level.id}
              className={`
                card p-6 cursor-pointer relative overflow-hidden
                ${selectedLevel?.id === level.id ? 'card-selected' : ''}
              `}
              onClick={() => handleLevelSelect(level)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              whileHover={{ scale: 1.01, x: 4 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <h3 className="text-xl font-semibold text-neutral-800">
                      {level.title}
                    </h3>
                    <div className="flex items-center gap-1">
                      {getProgressDots(level.level)}
                    </div>
                  </div>
                  <p className="text-neutral-600 leading-relaxed">
                    {level.description}
                  </p>
                </div>

                {/* Selection indicator */}
                <AnimatePresence>
                  {selectedLevel?.id === level.id && (
                    <motion.div
                      className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center ml-6"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      <Check className="w-5 h-5 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Progress bar */}
              <motion.div
                className="mt-4 h-1 bg-neutral-200 rounded-full overflow-hidden"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className="h-full bg-gradient-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${((level.level + 1) / 6) * 100}%` }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.8, ease: "easeOut" }}
                />
              </motion.div>

              {/* Hover effect overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-primary opacity-0 pointer-events-none"
                whileHover={{ opacity: 0.03 }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-neutral-600"
          >
            Back
          </Button>

          <Button
            variant="primary"
            onClick={handleNext}
            disabled={!selectedLevel}
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            className="px-8"
          >
            Continue
          </Button>
        </motion.div>

        {/* Encouragement note */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-sm text-neutral-500">
            Don't worry if you're not sure - we'll help you find your exact level with a quick assessment
          </p>
        </motion.div>
      </div>
    </Layout>
  );
};

export default LevelAssessmentScreen;