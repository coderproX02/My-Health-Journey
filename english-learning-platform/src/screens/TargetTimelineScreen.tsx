import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Zap, Clock, Leaf } from 'lucide-react';
import { Button, Layout, ProgressIndicator } from '../components';

interface TimelineOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  recommended?: boolean;
}

interface TargetTimelineScreenProps {
  onNext: (timeline: string) => void;
  onBack: () => void;
}

const TargetTimelineScreen: React.FC<TargetTimelineScreenProps> = ({ onNext, onBack }) => {
  const [selectedTimeline, setSelectedTimeline] = useState<string | null>(null);

  const timelineOptions: TimelineOption[] = [
    {
      id: 'asap',
      title: 'Right Away, ASAP!',
      subtitle: 'Urgent Goals',
      description: 'I have an immediate need (job interview, exam, travel)',
      icon: <Zap className="w-8 h-8" />,
      color: 'secondary'
    },
    {
      id: '3-6-months',
      title: 'In the next 3-6 months',
      subtitle: 'Balanced Approach',
      description: 'I want steady progress with achievable milestones',
      icon: <Clock className="w-8 h-8" />,
      color: 'primary',
      recommended: true
    },
    {
      id: 'no-rush',
      title: 'No rush, learning at my own pace',
      subtitle: 'Relaxed Journey',
      description: 'I prefer to learn gradually without time pressure',
      icon: <Leaf className="w-8 h-8" />,
      color: 'accent'
    }
  ];

  const handleTimelineSelect = (timelineId: string) => {
    setSelectedTimeline(timelineId);
  };

  const handleNext = () => {
    if (selectedTimeline) {
      onNext(selectedTimeline);
    }
  };

  const getColorClasses = (color: string, isSelected: boolean) => {
    const colorMap = {
      primary: {
        bg: isSelected ? 'bg-primary-500' : 'bg-primary-100',
        text: isSelected ? 'text-white' : 'text-primary-600',
        border: 'border-primary-200',
        ring: 'ring-primary-500'
      },
      secondary: {
        bg: isSelected ? 'bg-secondary-500' : 'bg-secondary-100',
        text: isSelected ? 'text-white' : 'text-secondary-600',
        border: 'border-secondary-200',
        ring: 'ring-secondary-500'
      },
      accent: {
        bg: isSelected ? 'bg-accent-500' : 'bg-accent-100',
        text: isSelected ? 'text-white' : 'text-accent-600',
        border: 'border-accent-200',
        ring: 'ring-accent-500'
      }
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <Layout showProgress currentStep={3} totalSteps={5}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ProgressIndicator totalSteps={5} currentStep={3} className="mb-8" />
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            When do you want to reach your English goal?
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Choose a timeline that fits your schedule and motivation
          </p>
        </motion.div>

        {/* Timeline visualization */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 transform -translate-y-1/2" />
            
            {/* Timeline points */}
            <div className="relative flex justify-between items-center">
              {['Start', '3 months', '6 months', '1 year'].map((point, index) => (
                <motion.div
                  key={point}
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                >
                  <div className="w-4 h-4 bg-white border-2 border-primary-300 rounded-full mb-2" />
                  <span className="text-sm text-neutral-600 font-medium">{point}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Timeline options */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {timelineOptions.map((option, index) => {
            const isSelected = selectedTimeline === option.id;
            const colorClasses = getColorClasses(option.color, isSelected);
            
            return (
              <motion.div
                key={option.id}
                className={`
                  card p-8 cursor-pointer relative overflow-hidden text-center
                  ${isSelected ? `card-selected ${colorClasses.ring}` : ''}
                `}
                onClick={() => handleTimelineSelect(option.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Recommended badge */}
                {option.recommended && (
                  <motion.div
                    className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs px-3 py-1 rounded-full font-semibold"
                    initial={{ scale: 0, rotate: 12 }}
                    animate={{ scale: 1, rotate: 12 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 500, damping: 30 }}
                  >
                    Recommended
                  </motion.div>
                )}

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
                  inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 transition-all duration-300
                  ${colorClasses.bg} ${colorClasses.text}
                `}>
                  {option.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-neutral-800 mb-2">
                  {option.title}
                </h3>
                <p className="text-primary-600 font-semibold mb-4">
                  {option.subtitle}
                </p>
                <p className="text-neutral-600 leading-relaxed">
                  {option.description}
                </p>

                {/* Progress curve visualization */}
                <motion.div
                  className="mt-6 h-16 relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                >
                  <svg
                    viewBox="0 0 200 60"
                    className="w-full h-full"
                    style={{ overflow: 'visible' }}
                  >
                    <motion.path
                      d={option.id === 'asap' 
                        ? "M0,50 Q50,10 100,20 T200,15"
                        : option.id === '3-6-months'
                        ? "M0,50 Q100,25 200,10"
                        : "M0,50 Q100,35 200,20"
                      }
                      stroke={isSelected ? colorClasses.bg.replace('bg-', '#') : '#E2E8F0'}
                      strokeWidth="2"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 1, ease: "easeOut" }}
                    />
                  </svg>
                </motion.div>

                {/* Hover effect overlay */}
                <motion.div
                  className={`absolute inset-0 opacity-0 pointer-events-none ${
                    option.color === 'primary' ? 'bg-gradient-primary' :
                    option.color === 'secondary' ? 'bg-gradient-secondary' :
                    'bg-accent-500'
                  }`}
                  whileHover={{ opacity: 0.05 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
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
            disabled={!selectedTimeline}
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            className="px-8"
          >
            Continue
          </Button>
        </motion.div>

        {/* Note */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-sm text-neutral-500">
            You can always adjust your timeline later as you progress
          </p>
        </motion.div>
      </div>
    </Layout>
  );
};

export default TargetTimelineScreen;