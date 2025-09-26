import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Clock, Shield, Star } from 'lucide-react';
import { Button, Layout, ProgressIndicator } from '../components';

interface AssessmentIntroScreenProps {
  onNext: () => void;
  onBack: () => void;
}

const AssessmentIntroScreen: React.FC<AssessmentIntroScreenProps> = ({ onNext, onBack }) => {
  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI-Powered Analysis",
      description: "Advanced algorithms assess your true skill level"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Just 3 Minutes",
      description: "Quick and efficient - no lengthy tests"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Completely Private",
      description: "Your responses are secure and confidential"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Personalized Results",
      description: "Get a learning path designed just for you"
    }
  ];

  return (
    <Layout showProgress currentStep={5} totalSteps={5}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ProgressIndicator totalSteps={5} currentStep={5} className="mb-8" />
          
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-3xl mb-6"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 20 }}
          >
            <Brain className="w-10 h-10 text-white" />
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-800 mb-4">
            Great! Let's find your starting point
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            A quick 3-minute assessment to personalize your learning path perfectly
          </p>
        </motion.div>

        {/* Assessment preview */}
        <motion.div
          className="glass-card p-8 mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="flex justify-center items-center gap-8 mb-6">
            {/* Step indicators */}
            {[
              { label: "Grammar & Vocab", time: "1 min" },
              { label: "Reading & Listening", time: "1 min" },
              { label: "Speaking (AI)", time: "1 min" }
            ].map((step, index) => (
              <motion.div
                key={step.label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              >
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold mb-2">
                  {index + 1}
                </div>
                <div className="text-sm font-medium text-neutral-700">
                  {step.label}
                </div>
                <div className="text-xs text-neutral-500">
                  {step.time}
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="bg-accent-50 border border-accent-200 rounded-xl p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-2 text-accent-700">
              <Star className="w-5 h-5" />
              <span className="font-semibold">AI Magic Moment</span>
            </div>
            <p className="text-accent-600 text-sm mt-1">
              Our AI will analyze your speaking patterns in real-time
            </p>
          </motion.div>
        </motion.div>

        {/* Features grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="flex items-start gap-4 p-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
            >
              <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-neutral-800 mb-1">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reassurance section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-neutral-100 rounded-full px-4 py-2 text-neutral-700 text-sm mb-4">
            <Shield className="w-4 h-4" />
            <span>This helps us create your perfect plan - no pressure!</span>
          </div>
          <p className="text-neutral-500 text-sm">
            There are no right or wrong answers. Just be yourself and do your best.
          </p>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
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
            onClick={onNext}
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            className="px-12 py-4 text-lg"
            size="lg"
          >
            Let's Go!
          </Button>
        </motion.div>

        {/* Fun fact */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <p className="text-xs text-neutral-400">
            💡 Fun fact: Most learners are surprised by how much they already know!
          </p>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AssessmentIntroScreen;