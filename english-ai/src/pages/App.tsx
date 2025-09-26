import { MotionConfig } from 'framer-motion';
import { Welcome } from './Welcome';
import { Onboarding } from './Onboarding';
import { useOnboardingStore } from '../state/onboardingStore';

export default function App() {
  const step = useOnboardingStore((s) => s.step);

  return (
    <MotionConfig transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}>
      {step === 0 ? <Welcome /> : <Onboarding />}
    </MotionConfig>
  );
}

