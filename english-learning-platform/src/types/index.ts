export interface UserGoal {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface UserLevel {
  id: string;
  title: string;
  description: string;
  level: number;
}

export interface TimeCommitment {
  id: string;
  title: string;
  description: string;
  minutes: number;
  icon: string;
}

export interface AssessmentQuestion {
  id: string;
  type: 'multiple-choice' | 'reading' | 'listening' | 'speaking';
  question: string;
  options?: string[];
  correctAnswer?: string;
  audioUrl?: string;
  text?: string;
}

export interface UserProgress {
  currentLevel: string;
  targetLevel: string;
  goal: UserGoal;
  timeCommitment: TimeCommitment;
  timeline: string;
  assessmentScore: number;
}

export interface LearningPath {
  currentLevel: string;
  targetLevel: string;
  estimatedWeeks: number;
  milestones: string[];
}