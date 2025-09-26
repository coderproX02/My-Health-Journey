import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  Plane, 
  MessageCircle, 
  GraduationCap, 
  BookOpen, 
  Pen, 
  Film, 
  Users,
  ArrowRight,
  Check
} from 'lucide-react';
import { Button, Layout, ProgressIndicator } from '../components';
import { UserGoal } from '../types';

interface GoalSettingScreenProps {
  onNext: (goal: UserGoal) => void;
  onBack: () => void;
}

const GoalSettingScreen: React.FC<GoalSettingScreenProps> = ({ onNext, onBack }) => {
  const [selectedGoal, setSelectedGoal] = useState<UserGoal | null>(null);

  const goals: UserGoal[] = [
    {
      id: 'career',
      title: 'Career Growth',
      description: 'Advance professionally with business English',
      icon: 'briefcase'
    },
    {
      id: 'exams',
      title: 'Exams (IELTS/PTE)',
      description: 'Prepare for English proficiency tests',
      icon: 'graduation-cap'
    },
    {
      id: 'speaking',
      title: 'Speak Confidently',
      description: 'Improve fluency and pronunciation',
      icon: 'message-circle'
    },
    {
      id: 'travel',
      title: 'Travel Abroad',
      description: 'Communicate while exploring the world',
      icon: 'plane'
    },
    {
      id: 'basics',
      title: 'Basic English',
      description: 'Start your English learning journey',
      icon: 'book-open'
    },
    {
      id: 'writing',
      title: 'Improve Reading & Writing',
      description: 'Enhance written communication skills',
      icon: 'pen'
    },
    {
      id: 'entertainment',
      title: 'Understand Movies & Songs',
      description: 'Enjoy English media without subtitles',
      icon: 'film'
    },
    {
      id: 'social',
      title: 'Make Friends & Meet New People',
      description: 'Connect with English speakers socially',
      icon: 'users'
    }
  ];

  const getIcon = (iconName: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'briefcase': <Briefcase className="w-8 h-8" />,
      'graduation-cap': <GraduationCap className="w-8 h-8" />,
      'message-circle': <MessageCircle className="w-8 h-8" />,
      'plane': <Plane className="w-8 h-8" />,
      'book-open': <BookOpen className="w-8 h-8" />,
      'pen': <Pen className="w-8 h-8" />,
      'film': <Film className="w-8 h-8" />,
      'users': <Users className="w-8 h-8" />
    };
    return iconMap[iconName] || <BookOpen className="w-8 h-8" />;
  };

  const handleGoalSelect = (goal: UserGoal) => {
    setSelectedGoal(goal);
  };

  const handleNext = () => {
    if (selectedGoal) {
      onNext(selectedGoal);
    }
  };

  return (
    <Layout showProgress currentStep={1} totalSteps={5}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ProgressIndicator totalSteps={5} currentStep={1} className="mb-8" />
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            What brings you to English?
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Choose your main goal so we can personalize your learning journey
          </p>
        </motion.div>

        {/* Goals grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              className={`
                card p-6 cursor-pointer relative overflow-hidden
                ${selectedGoal?.id === goal.id ? 'card-selected' : ''}
              `}
              onClick={() => handleGoalSelect(goal)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Selection indicator */}
              <AnimatePresence>
                {selectedGoal?.id === goal.id && (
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
                ${selectedGoal?.id === goal.id 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-primary-100 text-primary-600'
                }
              `}>
                {getIcon(goal.icon)}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-neutral-800 mb-2">
                {goal.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {goal.description}
              </p>

              {/* Hover effect overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-primary opacity-0 pointer-events-none"
                whileHover={{ opacity: 0.05 }}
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
            disabled={!selectedGoal}
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            className="px-8"
          >
            Continue
          </Button>
        </motion.div>

        {/* Selected goal preview */}
        <AnimatePresence>
          {selectedGoal && (
            <motion.div
              className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 shadow-lg md:hidden"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <div className="flex items-center justify-between max-w-sm mx-auto">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    {getIcon(selectedGoal.icon)}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-800">
                      {selectedGoal.title}
                    </div>
                    <div className="text-sm text-neutral-600">
                      Selected goal
                    </div>
                  </div>
                </div>
                <Check className="w-5 h-5 text-accent-500" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
};

export default GoalSettingScreen;