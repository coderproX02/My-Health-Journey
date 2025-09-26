import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  WelcomeScreen,
  GoalSettingScreen,
  LevelAssessmentScreen,
  TargetTimelineScreen,
  CommitmentScreen,
  AssessmentIntroScreen,
  AIAnalysisScreen,
  ResultsScreen,
  AccountCreationScreen
} from './screens';
import { UserGoal, UserLevel, TimeCommitment, UserProgress } from './types';

type AppState = 'welcome' | 'goal-setting' | 'level-assessment' | 'target-timeline' | 'commitment' | 'assessment-intro' | 'assessment' | 'ai-analysis' | 'results' | 'account-creation';

interface UserData {
  goal?: UserGoal;
  level?: UserLevel;
  timeline?: string;
  commitment?: TimeCommitment;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<AppState>('welcome');
  const [userData, setUserData] = useState<UserData>({});

  const handleNavigation = (screen: AppState, data?: Partial<UserData>) => {
    if (data) {
      setUserData(prev => ({ ...prev, ...data }));
    }
    setCurrentScreen(screen);
  };

  const goBack = () => {
    const navigationFlow: { [key in AppState]: AppState } = {
      'welcome': 'welcome',
      'goal-setting': 'welcome',
      'level-assessment': 'goal-setting',
      'target-timeline': 'level-assessment',
      'commitment': 'target-timeline',
      'assessment-intro': 'commitment',
      'assessment': 'assessment-intro',
      'ai-analysis': 'assessment',
      'results': 'ai-analysis',
      'account-creation': 'results'
    };
    setCurrentScreen(navigationFlow[currentScreen]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return (
          <WelcomeScreen
            onGetStarted={() => handleNavigation('goal-setting')}
          />
        );
      
      case 'goal-setting':
        return (
          <GoalSettingScreen
            onNext={(goal) => handleNavigation('level-assessment', { goal })}
            onBack={goBack}
          />
        );
      
      case 'level-assessment':
        return (
          <LevelAssessmentScreen
            onNext={(level) => handleNavigation('target-timeline', { level })}
            onBack={goBack}
          />
        );
      
      case 'target-timeline':
        return (
          <TargetTimelineScreen
            onNext={(timeline) => handleNavigation('commitment', { timeline })}
            onBack={goBack}
          />
        );
      
      case 'commitment':
        return (
          <CommitmentScreen
            onNext={(commitment) => handleNavigation('assessment-intro', { commitment })}
            onBack={goBack}
          />
        );
      
      case 'assessment-intro':
        return (
          <AssessmentIntroScreen
            onNext={() => handleNavigation('ai-analysis')}
            onBack={goBack}
          />
        );
      
      case 'ai-analysis':
        return (
          <AIAnalysisScreen
            onComplete={() => handleNavigation('results')}
          />
        );
      
      case 'results':
        const mockUserProgress: UserProgress = {
          currentLevel: 'B1',
          targetLevel: 'B2',
          goal: userData.goal!,
          timeCommitment: userData.commitment!,
          timeline: userData.timeline!,
          assessmentScore: 75
        };
        
        return (
          <ResultsScreen
            userProgress={mockUserProgress}
            onNext={() => handleNavigation('account-creation')}
          />
        );
      
      case 'account-creation':
        return (
          <AccountCreationScreen
            onComplete={() => {
              // Handle successful account creation
              alert('Welcome to your English learning journey!');
            }}
            onBack={goBack}
          />
        );
      
      // Placeholder for assessment screen
      case 'assessment':
        return (
          <div className="min-h-screen bg-gradient-bg flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-neutral-800 mb-4">
                Assessment Coming Soon!
              </h1>
              <p className="text-xl text-neutral-600 mb-8">
                For now, let's skip to the AI analysis
              </p>
              <button
                onClick={() => handleNavigation('ai-analysis')}
                className="btn-primary"
              >
                Continue to Analysis
              </button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;