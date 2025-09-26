import { motion, AnimatePresence } from 'framer-motion';
import { Button, Card, StepIndicator } from '../components/ui';
import { useOnboardingStore, type GoalKey, type LevelKey, type TargetKey, type CommitmentKey } from '../state/onboardingStore';
import { Briefcase, Plane, Mic2, Map, Book, FileText, Film, Users, Check, Coffee, Clock4, Trophy } from 'lucide-react';
import Confetti from 'react-confetti';
import { useEffect, useState } from 'react';

const goalDefs: { key: GoalKey; label: string; icon: any }[] = [
  { key: 'career', label: 'Career Growth', icon: Briefcase },
  { key: 'exams', label: 'Exams (IELTS/PTE)', icon: FileText },
  { key: 'speak', label: 'Speak Confidently', icon: Mic2 },
  { key: 'travel', label: 'Travel Abroad', icon: Plane },
  { key: 'basic', label: 'Basic English', icon: Map },
  { key: 'readwrite', label: 'Improve Reading & Writing', icon: Book },
  { key: 'media', label: 'Understand Movies & Songs', icon: Film },
  { key: 'friends', label: 'Make Friends & Meet New People', icon: Users },
];

const levelDefs: { key: LevelKey; title: string; desc: string; pct: number }[] = [
  { key: 'starting', title: 'Just starting', desc: 'Learning the basics from scratch', pct: 5 },
  { key: 'fewWords', title: 'Know few words & phrases', desc: 'Some vocabulary; need structure', pct: 15 },
  { key: 'simpleChats', title: 'Can follow simple chats', desc: 'Understand basics; limited speaking', pct: 30 },
  { key: 'talkButFumble', title: 'Can talk but fumbles', desc: 'Can converse; need fluency', pct: 50 },
  { key: 'grammarNeedsWork', title: 'Can speak but grammar needs work', desc: 'Intermediate; polish accuracy', pct: 70 },
  { key: 'fluentPolish', title: 'Fluent but want to sound better', desc: 'Advanced; polish naturalness', pct: 85 },
];

const targetDefs: { key: TargetKey; label: string; emphasis?: boolean }[] = [
  { key: 'asap', label: 'Right Away, ASAP!' },
  { key: 'months3to6', label: 'In the next 3-6 months', emphasis: true },
  { key: 'noRush', label: 'No rush, learning at my own pace' },
];

const commitmentDefs: { key: CommitmentKey; label: string; icon: any }[] = [
  { key: '5', label: 'Casual (5 mins)', icon: Coffee },
  { key: '15', label: 'Regular (15 mins)', icon: Clock4 },
  { key: '30', label: 'Serious (30 mins)', icon: Book },
  { key: '45+', label: 'Committed (45 mins+)', icon: Trophy },
];

export function Onboarding() {
  const { step, back, next } = useOnboardingStore();
  const total = 10; // as per spec screens

  return (
    <div className="min-h-full p-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <StepIndicator current={Math.min(step, total)} total={total} />
          {step > 0 && (
            <Button variant="ghost" size="md" onClick={back} aria-label="Go back">
              Back
            </Button>
          )}
        </div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {step === 1 && <Goals key="goals" />}
            {step === 2 && <Level key={`level`} />}
            {step === 3 && <Target key={`target`} />}
            {step === 4 && <Commitment key={`commitment`} />}
            {step === 5 && <AssessmentIntro key={`assess-intro`} />}
            {step === 6 && <Assessment key={`assess`} />}
            {step === 7 && <AIAnalysis key={`ai`} />}
            {step === 8 && <Results key={`results`} />}
            {step === 9 && <Account key={`account`} />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Goals() {
  const { goals, toggleGoal, next } = useOnboardingStore();

  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
      <h2 className="text-3xl md:text-4xl font-bold">What brings you to English?</h2>
      <p className="text-charcoal/70 mt-2">Select all that apply</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {goalDefs.map(({ key, label, icon: Icon }) => {
          const selected = goals.includes(key);
          return (
            <Card
              key={key}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              className={`p-5 smooth cursor-pointer ${selected ? 'ring-2 ring-ocean-600 bg-ocean-600/5' : 'hover:shadow-md'}`}
              onClick={() => toggleGoal(key)}
              onKeyDown={(e) => e.key === 'Enter' && toggleGoal(key)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Icon className="text-ocean-900" />
                  <span className="font-semibold">{label}</span>
                </div>
                {selected && <Check className="text-mint" aria-hidden />}
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={next} aria-label="Continue">Continue</Button>
      </div>
    </motion.div>
  );
}

function Level() {
  const { level, setLevel, next } = useOnboardingStore();
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
      <h2 className="text-3xl md:text-4xl font-bold">How would you describe your current English level?</h2>
      <div className="mt-6 space-y-4">
        {levelDefs.map((lvl) => (
          <Card
            key={lvl.key}
            role="button"
            tabIndex={0}
            aria-pressed={level === lvl.key}
            className={`p-5 smooth cursor-pointer ${level === lvl.key ? 'ring-2 ring-ocean-600 bg-ocean-600/5' : 'hover:shadow-md'}`}
            onClick={() => setLevel(lvl.key)}
            onKeyDown={(e) => e.key === 'Enter' && setLevel(lvl.key)}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-semibold">{lvl.title}</div>
                <div className="text-charcoal/70 text-sm">{lvl.desc}</div>
              </div>
              <div className="w-48 h-2 bg-soft-border rounded-full overflow-hidden">
                <div className="h-full bg-mint" style={{ width: `${lvl.pct}%` }} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={next} aria-label="Continue">Continue</Button>
      </div>
    </motion.div>
  );
}

function Target() {
  const { target, setTarget, next } = useOnboardingStore();
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
      <h2 className="text-3xl md:text-4xl font-bold">When do you want to reach your English goal?</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {targetDefs.map((t) => (
          <button
            key={t.key}
            className={`rounded-full px-6 py-3 border smooth ${
              target === t.key ? 'bg-ocean-600 text-white border-ocean-600' : 'bg-white border-soft-border hover:bg-soft-gray'
            } ${t.emphasis ? 'ring-2 ring-coral/50' : ''}`}
            onClick={() => setTarget(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={next} aria-label="Continue">Continue</Button>
      </div>
    </motion.div>
  );
}

function Commitment() {
  const { commitment, setCommitment, next } = useOnboardingStore();
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
      <h2 className="text-3xl md:text-4xl font-bold">How much time can you spend learning daily?</h2>
      <p className="text-charcoal/70 mt-2">You can change this anytime</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {commitmentDefs.map(({ key, label, icon: Icon }) => (
          <Card
            key={key}
            role="button"
            tabIndex={0}
            aria-pressed={commitment === key}
            className={`p-5 smooth cursor-pointer text-center ${commitment === key ? 'ring-2 ring-ocean-600 bg-ocean-600/5' : 'hover:shadow-md'}`}
            onClick={() => setCommitment(key)}
            onKeyDown={(e) => e.key === 'Enter' && setCommitment(key)}
          >
            <div className="flex flex-col items-center gap-3">
              <Icon className="text-ocean-900" />
              <div className="font-semibold">{label}</div>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex justify-end">
        <Button onClick={next} aria-label="Continue">Continue</Button>
      </div>
    </motion.div>
  );
}

function AssessmentIntro() {
  const { next } = useOnboardingStore();
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} className="max-w-3xl">
      <h2 className="text-3xl md:text-4xl font-bold">Great! Let's find your starting point</h2>
      <p className="text-charcoal/70 mt-2">A quick 3-minute check to personalize your learning path</p>
      <Card className="p-6 mt-6">
        <p className="text-charcoal/80">This helps us create your perfect plan - no pressure!</p>
        <div className="mt-6 flex justify-end">
          <Button onClick={next} aria-label="Start assessment">Let's Go</Button>
        </div>
      </Card>
    </motion.div>
  );
}

function Assessment() {
  const { next } = useOnboardingStore();
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} className="space-y-6">
      <Card className="p-6">
        <div className="text-sm text-charcoal/70 font-medium">Part 1 of 3 • Grammar/Vocab</div>
        <div className="mt-3 text-xl font-semibold">Choose the correct option:</div>
        <div className="mt-4 grid gap-3">
          {['He go to school', 'He goes to school', 'He going to school', 'He gone to school'].map((opt, i) => (
            <button key={i} className="text-left p-4 rounded-xl border bg-white hover:bg-soft-gray smooth">
              {opt}
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="text-sm text-charcoal/70 font-medium">Part 2 of 3 • Reading</div>
        <p className="mt-3 text-charcoal/80">Alice moved to a new city for work. She enjoys visiting cafes on weekends and meeting new people.</p>
        <div className="mt-4 grid gap-3">
          {['Why did Alice move?', 'Where does she go on weekends?', 'Who does she meet?'].map((q, i) => (
            <button key={i} className="text-left p-4 rounded-xl border bg-white hover:bg-soft-gray smooth">
              {q}
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="text-sm text-charcoal/70 font-medium">Part 3 of 3 • Speaking</div>
        <div className="mt-3">Read the sentence aloud: <span className="font-semibold">"I would like a cup of coffee, please."</span></div>
        <div className="mt-4 flex items-center gap-3">
          <Button aria-label="Record">Record</Button>
          <div className="h-2 w-48 bg-soft-border rounded-full overflow-hidden">
            <div className="h-full bg-ocean-600 w-1/3 animate-pulse" />
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button onClick={next} aria-label="Analyze">Analyze</Button>
      </div>
    </motion.div>
  );
}

function AIAnalysis() {
  const { next } = useOnboardingStore();
  useEffect(() => {
    const id = setTimeout(next, 1800);
    return () => clearTimeout(id);
  }, [next]);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center min-h-[60vh]">
      <div className="relative w-full max-w-3xl h-64 rounded-xl overflow-hidden bg-gradient-to-r from-ocean-900 to-ocean-600">
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(circle at 20% 20%, white, transparent 40%)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-xl font-semibold animate-pulse">Analyzing your skills… Calibrating your level… Building your personalized plan…</div>
        </div>
      </div>
      <div className="sr-only">Processing</div>
    </motion.div>
  );
}

function Results() {
  const { next } = useOnboardingStore();
  const [dims, setDims] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const onResize = () => setDims({ width: window.innerWidth, height: window.innerHeight });
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }}>
      {dims.width > 0 && <Confetti width={dims.width} height={dims.height} numberOfPieces={180} recycle={false} gravity={0.25} />}
      <Card className="p-6 relative">
        <div className="text-3xl font-bold">You're at a <span className="text-ocean-600">B1</span> Level!</div>
        <div className="mt-2 text-charcoal/70">Here’s your roadmap to B2</div>
        <div className="mt-6 h-40 bg-gradient-to-r from-soft-gray to-white rounded-xl border relative">
          <div className="absolute left-6 top-1/2 -translate-y-1/2">A2</div>
          <div className="absolute left-1/3 top-1/2 -translate-y-1/2">B1</div>
          <div className="absolute left-2/3 top-1/2 -translate-y-1/2">B2</div>
          <div className="absolute left-[35%] top-1/2 -translate-y-1/2 text-mint font-bold">You are here</div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={next} aria-label="Start journey">Start Your Journey to B2</Button>
        </div>
      </Card>
    </motion.div>
  );
}

function Account() {
  return (
    <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} className="max-w-xl">
      <h2 className="text-3xl md:text-4xl font-bold">Save Your Progress and Start Learning!</h2>
      <Card className="p-6 mt-6 space-y-3">
        <button className="w-full rounded-xl h-12 bg-black text-white font-semibold">Continue with Apple</button>
        <button className="w-full rounded-xl h-12 bg-white border font-semibold">Continue with Google</button>
        <div className="h-px bg-soft-border my-3" />
        <input aria-label="Email" placeholder="Email" className="w-full h-12 rounded-xl border px-4" />
        <input aria-label="Password" placeholder="Password" type="password" className="w-full h-12 rounded-xl border px-4" />
        <Button className="w-full" size="md" aria-label="Create account">Create Account</Button>
      </Card>
    </motion.div>
  );
}

