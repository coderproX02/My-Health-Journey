import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type GoalKey =
  | 'career'
  | 'exams'
  | 'speak'
  | 'travel'
  | 'basic'
  | 'readwrite'
  | 'media'
  | 'friends';

export type LevelKey =
  | 'starting'
  | 'fewWords'
  | 'simpleChats'
  | 'talkButFumble'
  | 'grammarNeedsWork'
  | 'fluentPolish';

export type TargetKey = 'asap' | 'months3to6' | 'noRush';
export type CommitmentKey = '5' | '15' | '30' | '45+';

type OnboardingState = {
  step: number; // 0 welcome, 1 goals, 2 level, 3 target, 4 commitment, 5 assessment intro, 6 assessment, 7 analysis, 8 results, 9 account
  goals: GoalKey[];
  level?: LevelKey;
  target?: TargetKey;
  commitment?: CommitmentKey;
  setStep: (n: number) => void;
  next: () => void;
  back: () => void;
  toggleGoal: (g: GoalKey) => void;
  setLevel: (l: LevelKey) => void;
  setTarget: (t: TargetKey) => void;
  setCommitment: (c: CommitmentKey) => void;
  reset: () => void;
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      step: 0,
      goals: [],
      setStep: (n) => set({ step: n }),
      next: () => set({ step: get().step + 1 }),
      back: () => set({ step: Math.max(0, get().step - 1) }),
      toggleGoal: (g) =>
        set((s) => ({
          goals: s.goals.includes(g)
            ? s.goals.filter((x) => x !== g)
            : [...s.goals, g],
        })),
      setLevel: (l) => set({ level: l }),
      setTarget: (t) => set({ target: t }),
      setCommitment: (c) => set({ commitment: c }),
      reset: () =>
        set({ step: 0, goals: [], level: undefined, target: undefined, commitment: undefined }),
    }),
    { name: 'onboarding' }
  )
);

