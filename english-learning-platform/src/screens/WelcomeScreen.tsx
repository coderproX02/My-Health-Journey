import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Globe, Users, Award } from 'lucide-react';
import { Button, Layout } from '../components';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI-Powered Learning",
      description: "Personalized lessons that adapt to your pace"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Real-World English",
      description: "Learn practical English for your specific goals"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Guidance",
      description: "Learn from native speakers and language experts"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Track Progress",
      description: "See your improvement with detailed analytics"
    }
  ];

  return (
    <Layout className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-4xl mx-auto text-center">
        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-20 h-20 bg-primary-200/30 rounded-full blur-xl"
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-1/3 right-1/3 w-16 h-16 bg-secondary-200/30 rounded-full blur-xl"
            animate={{
              y: [0, 15, 0],
              x: [0, -15, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/2 w-24 h-24 bg-accent-200/30 rounded-full blur-xl"
            animate={{
              y: [0, -25, 0],
              x: [0, 20, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Main content */}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Hero section */}
          <div className="mb-16">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 gradient-text leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Unlock Your
              <br />
              English Potential
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              AI-powered learning tailored just for you. 
              Master English with confidence through personalized lessons and expert guidance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Button
                variant="primary"
                size="xl"
                onClick={onGetStarted}
                icon={<ArrowRight className="w-6 h-6" />}
                iconPosition="right"
                className="text-xl px-12 py-6 shadow-2xl hover:shadow-3xl"
              >
                Get Started Free
              </Button>
            </motion.div>
          </div>

          {/* Features grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="glass-card p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-xl mb-4 text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-neutral-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="mt-16 pt-8 border-t border-neutral-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <p className="text-neutral-500 text-sm mb-4">Trusted by thousands of learners worldwide</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-2xl font-bold text-neutral-400">10K+</div>
              <div className="text-neutral-300">•</div>
              <div className="text-2xl font-bold text-neutral-400">50+</div>
              <div className="text-neutral-300">•</div>
              <div className="text-2xl font-bold text-neutral-400">95%</div>
            </div>
            <div className="flex justify-center items-center space-x-8 text-xs text-neutral-400 mt-2">
              <span>Active Learners</span>
              <span className="opacity-0">•</span>
              <span>Countries</span>
              <span className="opacity-0">•</span>
              <span>Success Rate</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default WelcomeScreen;