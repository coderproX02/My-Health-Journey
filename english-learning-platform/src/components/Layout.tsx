import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
  showProgress?: boolean;
  currentStep?: number;
  totalSteps?: number;
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  showProgress = false,
  currentStep = 1,
  totalSteps = 5,
  className = ''
}) => {
  const progressPercentage = showProgress ? (currentStep / totalSteps) * 100 : 0;

  return (
    <div className={`min-h-screen bg-gradient-bg ${className}`}>
      {/* Progress bar at top */}
      <AnimatePresence>
        {showProgress && (
          <motion.div
            className="fixed top-0 left-0 right-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="h-1 bg-neutral-200">
              <motion.div
                className="h-full bg-gradient-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative">
        <motion.div
          className="container mx-auto px-4 py-8 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default Layout;