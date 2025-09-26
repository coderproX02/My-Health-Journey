import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  ArrowRight, 
  Star, 
  Target, 
  Calendar, 
  TrendingUp,
  Award,
  Zap,
  CheckCircle
} from 'lucide-react';
import { Button, Layout } from '../components';
import { UserProgress, LearningPath } from '../types';

interface ResultsScreenProps {
  userProgress: UserProgress;
  onNext: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ userProgress, onNext }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  // Mock learning path data
  const learningPath: LearningPath = {
    currentLevel: 'B1',
    targetLevel: 'B2',
    estimatedWeeks: 12,
    milestones: ['Grammar Foundations', 'Vocabulary Building', 'Conversation Practice', 'Advanced Writing']
  };

  useEffect(() => {
    // Trigger confetti after component mounts
    setTimeout(() => setShowConfetti(true), 500);
    
    // Animate elements in sequence
    const intervals = [
      setTimeout(() => setAnimationStep(1), 1000),
      setTimeout(() => setAnimationStep(2), 1500),
      setTimeout(() => setAnimationStep(3), 2000),
      setTimeout(() => setAnimationStep(4), 2500),
    ];

    return () => intervals.forEach(clearTimeout);
  }, []);

  const levelColors = {
    'A1': { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' },
    'A2': { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
    'B1': { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' },
    'B2': { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' },
    'C1': { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200' },
    'C2': { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200' },
  };

  const currentLevelColor = levelColors[learningPath.currentLevel as keyof typeof levelColors] || levelColors['B1'];
  const targetLevelColor = levelColors[learningPath.targetLevel as keyof typeof levelColors] || levelColors['B2'];

  return (
    <Layout className="min-h-screen">
      {/* Confetti animation */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {Array.from({ length: 50 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#3B82F6', '#F97316', '#10B981', '#F59E0B'][Math.floor(Math.random() * 4)],
                }}
                initial={{
                  y: -100,
                  rotate: 0,
                  opacity: 1,
                }}
                animate={{
                  y: window.innerHeight + 100,
                  rotate: 360 * (Math.random() * 2 - 1),
                  opacity: 0,
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 2,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto">
        {/* Header with celebration */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-24 h-24 bg-gradient-primary rounded-full mb-6"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              delay: 0.3, 
              duration: 0.8, 
              type: "spring", 
              stiffness: 200, 
              damping: 20 
            }}
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <span className="gradient-text">You're at a {learningPath.currentLevel} Level!</span>
          </motion.h1>

          <motion.p
            className="text-xl text-neutral-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Congratulations! We've analyzed your skills and created the perfect learning path for you.
          </motion.p>
        </motion.div>

        {/* Current level showcase */}
        <motion.div
          className="glass-card p-8 mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: animationStep >= 1 ? 1 : 0, y: animationStep >= 1 ? 0 : 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-8 mb-6">
            <div className="text-center">
              <div className={`
                inline-flex items-center justify-center w-20 h-20 rounded-2xl text-2xl font-bold mb-2
                ${currentLevelColor.bg} ${currentLevelColor.text} ${currentLevelColor.border} border-2
              `}>
                {learningPath.currentLevel}
              </div>
              <div className="text-sm text-neutral-600">Current Level</div>
            </div>
            
            <motion.div
              className="flex items-center"
              initial={{ scale: 0 }}
              animate={{ scale: animationStep >= 2 ? 1 : 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            >
              <ArrowRight className="w-8 h-8 text-primary-500" />
            </motion.div>
            
            <div className="text-center">
              <div className={`
                inline-flex items-center justify-center w-20 h-20 rounded-2xl text-2xl font-bold mb-2
                ${targetLevelColor.bg} ${targetLevelColor.text} ${targetLevelColor.border} border-2
              `}>
                {learningPath.targetLevel}
              </div>
              <div className="text-sm text-neutral-600">Target Level</div>
            </div>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: animationStep >= 3 ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3">
              <Calendar className="w-5 h-5 text-primary-500" />
              <div>
                <div className="text-2xl font-bold text-neutral-800">
                  {learningPath.estimatedWeeks}
                </div>
                <div className="text-sm text-neutral-600">weeks to goal</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <Target className="w-5 h-5 text-accent-500" />
              <div>
                <div className="text-2xl font-bold text-neutral-800">
                  {userProgress.timeCommitment?.minutes}
                </div>
                <div className="text-sm text-neutral-600">mins daily</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-3">
              <TrendingUp className="w-5 h-5 text-secondary-500" />
              <div>
                <div className="text-2xl font-bold text-neutral-800">
                  Fast
                </div>
                <div className="text-sm text-neutral-600">progress rate</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Learning path roadmap */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: animationStep >= 4 ? 1 : 0, y: animationStep >= 4 ? 0 : 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-neutral-800 text-center mb-8">
            Your Learning Journey
          </h2>

          <div className="relative">
            {/* Progress line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-neutral-200 transform -translate-y-1/2" />
            <motion.div
              className="absolute top-1/2 left-0 h-1 bg-gradient-primary transform -translate-y-1/2"
              initial={{ width: 0 }}
              animate={{ width: "25%" }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
            />

            {/* Milestones */}
            <div className="relative flex justify-between">
              {learningPath.milestones.map((milestone, index) => {
                const isCompleted = index === 0;
                const isCurrent = index === 1;
                
                return (
                  <motion.div
                    key={milestone}
                    className="flex flex-col items-center max-w-[200px]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.2, duration: 0.6 }}
                  >
                    <motion.div
                      className={`
                        w-12 h-12 rounded-full flex items-center justify-center mb-3 border-4
                        ${isCompleted 
                          ? 'bg-accent-500 border-accent-500 text-white' 
                          : isCurrent 
                            ? 'bg-primary-500 border-primary-500 text-white'
                            : 'bg-white border-neutral-300 text-neutral-400'
                        }
                      `}
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : isCurrent ? (
                        <Zap className="w-6 h-6" />
                      ) : (
                        <Star className="w-6 h-6" />
                      )}
                    </motion.div>
                    
                    <div className="text-center">
                      <h3 className={`
                        text-sm font-semibold mb-1
                        ${isCompleted || isCurrent ? 'text-neutral-800' : 'text-neutral-500'}
                      `}>
                        {milestone}
                      </h3>
                      <div className="text-xs text-neutral-500">
                        {isCompleted ? 'Ready to start' : isCurrent ? 'Coming next' : `Week ${(index + 1) * 3}`}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Achievement badges */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          {[
            { icon: <Award className="w-6 h-6" />, label: "Quick Learner", color: "accent" },
            { icon: <Target className="w-6 h-6" />, label: "Goal Oriented", color: "primary" },
            { icon: <Zap className="w-6 h-6" />, label: "Fast Tracker", color: "secondary" },
            { icon: <Star className="w-6 h-6" />, label: "High Potential", color: "accent" }
          ].map((badge, index) => (
            <motion.div
              key={badge.label}
              className="card p-4 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <div className={`
                inline-flex items-center justify-center w-12 h-12 rounded-xl mb-2
                ${badge.color === 'primary' ? 'bg-primary-100 text-primary-600' :
                  badge.color === 'secondary' ? 'bg-secondary-100 text-secondary-600' :
                  'bg-accent-100 text-accent-600'}
              `}>
                {badge.icon}
              </div>
              <div className="text-sm font-semibold text-neutral-800">
                {badge.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <Button
            variant="primary"
            size="xl"
            onClick={onNext}
            icon={<ArrowRight className="w-6 h-6" />}
            iconPosition="right"
            className="text-xl px-12 py-6 shadow-2xl"
          >
            Start Your Journey to {learningPath.targetLevel}
          </Button>
          
          <p className="text-sm text-neutral-500 mt-4">
            Join thousands of successful English learners today
          </p>
        </motion.div>
      </div>
    </Layout>
  );
};

export default ResultsScreen;