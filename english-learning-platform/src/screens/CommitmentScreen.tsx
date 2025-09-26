import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Coffee, Clock, BookOpen, Trophy } from 'lucide-react';
import { Button, Layout, ProgressIndicator } from '../components';
import { TimeCommitment } from '../types';

interface CommitmentScreenProps {
  onNext: (commitment: TimeCommitment) => void;
  onBack: () => void;
}

const CommitmentScreen: React.FC<CommitmentScreenProps> = ({ onNext, onBack }) => {
  const [selectedCommitment, setSelectedCommitment] = useState<TimeCommitment | null>(null);

  const commitmentOptions: TimeCommitment[] = [
    {
      id: 'casual',
      title: 'Casual',
      description: 'Perfect for busy schedules',
      minutes: 5,
      icon: 'coffee'
    },
    {
      id: 'regular',
      title: 'Regular',
      description: 'Steady progress every day',
      minutes: 15,
      icon: 'clock'
    },
    {
      id: 'serious',
      title: 'Serious',
      description: 'Focused learning sessions',
      minutes: 30,
      icon: 'book-open'
    },
    {
      id: 'committed',
      title: 'Committed',
      description: 'Maximum progress potential',
      minutes: 45,
      icon: 'trophy'
    }
  ];

  const getIcon = (iconName: string, isSelected: boolean = false) => {
    const iconClass = `w-8 h-8 ${isSelected ? 'text-white' : ''}`;
    const iconMap: { [key: string]: React.ReactNode } = {
      'coffee': <Coffee className={iconClass} />,
      'clock': <Clock className={iconClass} />,
      'book-open': <BookOpen className={iconClass} />,
      'trophy': <Trophy className={iconClass} />
    };
    return iconMap[iconName] || <Clock className={iconClass} />;
  };

  const getProgressEstimate = (minutes: number) => {
    const estimates = {
      5: { weeks: 24, level: 'Gradual' },
      15: { weeks: 16, level: 'Steady' },
      30: { weeks: 12, level: 'Fast' },
      45: { weeks: 8, level: 'Rapid' }
    };
    return estimates[minutes as keyof typeof estimates] || estimates[15];
  };

  const handleCommitmentSelect = (commitment: TimeCommitment) => {
    setSelectedCommitment(commitment);
  };

  const handleNext = () => {
    if (selectedCommitment) {
      onNext(selectedCommitment);
    }
  };

  return (
    <Layout showProgress currentStep={4} totalSteps={5}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ProgressIndicator totalSteps={5} currentStep={4} className="mb-8" />
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            How much time can you spend learning daily?
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Choose a commitment that fits your lifestyle - consistency matters more than duration
          </p>
        </motion.div>

        {/* Commitment options */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {commitmentOptions.map((option, index) => {
            const isSelected = selectedCommitment?.id === option.id;
            const estimate = getProgressEstimate(option.minutes);
            
            return (
              <motion.div
                key={option.id}
                className={`
                  card p-6 cursor-pointer relative overflow-hidden text-center
                  ${isSelected ? 'card-selected' : ''}
                `}
                onClick={() => handleCommitmentSelect(option)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Selection indicator */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      className="absolute top-4 right-4 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      <Check className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Icon */}
                <div className={`
                  inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-300
                  ${isSelected 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-primary-100 text-primary-600'
                  }
                `}>
                  {getIcon(option.icon, isSelected)}
                </div>

                {/* Title and time */}
                <h3 className="text-xl font-bold text-neutral-800 mb-1">
                  {option.title}
                </h3>
                <div className="text-2xl font-bold text-primary-600 mb-2">
                  {option.minutes} mins
                </div>
                <p className="text-neutral-600 text-sm mb-4">
                  {option.description}
                </p>

                {/* Progress estimate */}
                <div className="bg-neutral-50 rounded-lg p-3">
                  <div className="text-xs text-neutral-500 mb-1">
                    Estimated progress
                  </div>
                  <div className="text-sm font-semibold text-neutral-700">
                    {estimate.level} • {estimate.weeks} weeks
                  </div>
                </div>

                {/* Visual time representation */}
                <motion.div
                  className="mt-4 flex justify-center space-x-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                >
                  {Array.from({ length: Math.ceil(option.minutes / 15) }, (_, i) => (
                    <motion.div
                      key={i}
                      className={`
                        w-2 h-8 rounded-full
                        ${isSelected ? 'bg-primary-500' : 'bg-neutral-300'}
                      `}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 + i * 0.1, duration: 0.3 }}
                    />
                  ))}
                </motion.div>

                {/* Hover effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-primary opacity-0 pointer-events-none"
                  whileHover={{ opacity: 0.05 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Selected commitment details */}
        <AnimatePresence>
          {selectedCommitment && (
            <motion.div
              className="glass-card p-6 mb-8 text-center"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                  {getIcon(selectedCommitment.icon)}
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-neutral-800">
                    {selectedCommitment.minutes} minutes daily
                  </h3>
                  <p className="text-neutral-600">
                    {selectedCommitment.title} commitment level
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary-600">
                    {selectedCommitment.minutes * 7}
                  </div>
                  <div className="text-sm text-neutral-600">mins/week</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent-600">
                    {getProgressEstimate(selectedCommitment.minutes).weeks}
                  </div>
                  <div className="text-sm text-neutral-600">weeks to goal</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary-600">
                    {getProgressEstimate(selectedCommitment.minutes).level}
                  </div>
                  <div className="text-sm text-neutral-600">progress</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
            disabled={!selectedCommitment}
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
            You can change this anytime • Remember, consistency beats perfection!
          </p>
        </motion.div>
      </div>
    </Layout>
  );
};

export default CommitmentScreen;