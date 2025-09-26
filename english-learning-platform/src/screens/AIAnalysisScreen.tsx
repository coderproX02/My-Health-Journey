import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, Zap, Target, CheckCircle } from 'lucide-react';
import { Layout } from '../components';

interface AIAnalysisScreenProps {
  onComplete: () => void;
}

const AIAnalysisScreen: React.FC<AIAnalysisScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const analysisSteps = useMemo(() => [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Analyzing your skills...",
      description: "Processing grammar and vocabulary responses",
      duration: 2000
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Calibrating your level...",
      description: "Evaluating reading and listening comprehension",
      duration: 2500
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Understanding your goals...",
      description: "Matching your objectives with optimal learning paths",
      duration: 2000
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Building your personalized plan...",
      description: "Creating your unique English learning journey",
      duration: 2500
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Almost ready!",
      description: "Finalizing your customized experience",
      duration: 1000
    }
  ], []);

  useEffect(() => {
    const totalDuration = analysisSteps.reduce((sum, step) => sum + step.duration, 0);
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += 50;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      // Determine current step
      let cumulativeDuration = 0;
      let stepIndex = 0;
      for (let i = 0; i < analysisSteps.length; i++) {
        cumulativeDuration += analysisSteps[i].duration;
        if (elapsed < cumulativeDuration) {
          stepIndex = i;
          break;
        }
        stepIndex = i + 1;
      }
      setCurrentStep(stepIndex);

      if (elapsed >= totalDuration) {
        clearInterval(interval);
        setTimeout(() => onComplete(), 500);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [analysisSteps, onComplete]);

  return (
    <Layout className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-2xl mx-auto text-center">
        {/* Floating particles animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-300/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Main content */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* AI Brain Animation */}
          <motion.div
            className="relative mb-12"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
          >
            <motion.div
              className="w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center mx-auto relative"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.3)",
                  "0 0 40px rgba(59, 130, 246, 0.5)",
                  "0 0 20px rgba(59, 130, 246, 0.3)"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Brain className="w-16 h-16 text-white" />
              
              {/* Pulsing rings */}
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0 border-2 border-primary-300/30 rounded-full"
                  animate={{
                    scale: [1, 1.5, 2],
                    opacity: [0.5, 0.2, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: ring * 0.4,
                    ease: "easeOut"
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Current step display */}
          <AnimatePresence mode="wait">
            {currentStep < analysisSteps.length && (
              <motion.div
                key={currentStep}
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-2xl mb-6"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="text-primary-600">
                    {analysisSteps[currentStep]?.icon}
                  </div>
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
                  {analysisSteps[currentStep]?.title}
                </h2>
                <p className="text-lg text-neutral-600 max-w-md mx-auto">
                  {analysisSteps[currentStep]?.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress bar */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="w-full max-w-md mx-auto">
              <div className="flex justify-between text-sm text-neutral-600 mb-2">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Step indicators */}
          <motion.div
            className="flex justify-center gap-2 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {analysisSteps.map((_, index) => (
              <motion.div
                key={index}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${index < currentStep 
                    ? 'bg-accent-500' 
                    : index === currentStep 
                      ? 'bg-primary-500' 
                      : 'bg-neutral-300'
                  }
                `}
                animate={index === currentStep ? {
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                } : {}}
                transition={{
                  duration: 1,
                  repeat: index === currentStep ? Infinity : 0,
                  ease: "easeInOut"
                }}
              />
            ))}
          </motion.div>

          {/* AI insights */}
          <motion.div
            className="glass-card p-6 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-accent-500" />
              <span className="text-sm font-semibold text-accent-600">
                AI Insights
              </span>
            </div>
            <div className="text-left space-y-2 text-sm text-neutral-600">
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: currentStep >= 1 ? 1 : 0.3, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <div className={`w-2 h-2 rounded-full ${currentStep >= 1 ? 'bg-accent-500' : 'bg-neutral-300'}`} />
                <span>Grammar patterns identified</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: currentStep >= 2 ? 1 : 0.3, x: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <div className={`w-2 h-2 rounded-full ${currentStep >= 2 ? 'bg-accent-500' : 'bg-neutral-300'}`} />
                <span>Comprehension level assessed</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: currentStep >= 3 ? 1 : 0.3, x: 0 }}
                transition={{ delay: 2, duration: 0.5 }}
              >
                <div className={`w-2 h-2 rounded-full ${currentStep >= 3 ? 'bg-accent-500' : 'bg-neutral-300'}`} />
                <span>Learning preferences mapped</span>
              </motion.div>
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: currentStep >= 4 ? 1 : 0.3, x: 0 }}
                transition={{ delay: 2.5, duration: 0.5 }}
              >
                <div className={`w-2 h-2 rounded-full ${currentStep >= 4 ? 'bg-accent-500' : 'bg-neutral-300'}`} />
                <span>Personalized path created</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Loading text */}
          <motion.p
            className="text-sm text-neutral-500 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            This won't take long... Our AI is working its magic! ✨
          </motion.p>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AIAnalysisScreen;