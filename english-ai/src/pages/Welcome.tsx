import { motion } from 'framer-motion';
import { Button, GlassPanel } from '../components/ui';
import { useOnboardingStore } from '../state/onboardingStore';

export function Welcome() {
  const next = useOnboardingStore((s) => s.next);

  return (
    <div className="min-h-full flex items-center justify-center p-6">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-ocean-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-[28rem] h-[28rem] bg-coral/10 rounded-full blur-3xl" />
      </div>

      <GlassPanel className="max-w-3xl w-full p-12 text-center">
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold gradient-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Unlock Your English Potential
        </motion.h1>
        <motion.p
          className="mt-4 text-xl text-charcoal/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          AI-powered learning tailored just for you
        </motion.p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button aria-label="Get Started" onClick={next}>
            Get Started
          </Button>
        </motion.div>
      </GlassPanel>
    </div>
  );
}

