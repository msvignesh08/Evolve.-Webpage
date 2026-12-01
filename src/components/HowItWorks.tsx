import { useState } from 'react';
import { motion } from 'motion/react';

const STEPS = [
  {
    number: '01',
    title: 'Choose your allowed apps',
    description: 'Keep essential tools available while you focus.',
    detail: 'Create custom app groups like Default or Study so only what you need stays accessible.',
  },
  {
    number: '02',
    title: 'Pick a topic, duration & companion',
    description: 'Set a clear intention and customise your workspace.',
    detail: 'Pick from quick presets (15, 25, 45, 60 min), choose your buddy style, dial face, and voice pack.',
  },
  {
    number: '03',
    title: 'Start focus mode',
    description: 'Let Evolve keep distracting apps out of reach.',
    detail: 'Enable Stricter mode whenever you want no pause and an EXIT confirmation lock.',
  },
  {
    number: '04',
    title: 'Finish and earn emergency passes',
    description: 'Complete sessions and track your 12-week consistency.',
    detail: 'Completed 15+ minute sessions build your streak and earn emergency passes for later.',
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how" className="py-14 sm:py-24">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
            03. Workflow
          </p>
          <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
            Set your rules. Start your session. Get to work.
          </h2>
          <p className="mt-4 max-w-[490px] text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:text-base">
            No bloated productivity system. Decide what matters right now, put distractions behind a shield, and begin.
          </p>

          <div className="mt-7 border-t border-[var(--site-divider)] pt-5 text-xs leading-relaxed text-[var(--site-text-secondary)]">
            <p className="font-semibold text-[var(--site-text)]">
              Everything stays on your Android device.
            </p>
            <p className="mt-1">
              Your focus history, settings, app groups, and timetable never leave your phone — zero ads, zero analytics, and zero accounts.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-3xl p-6 sm:p-7"
        >
          <div className="divide-y divide-[var(--site-divider)]">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="group flex min-h-[56px] w-full items-start gap-4 py-4 text-left transition-colors first:pt-1 last:pb-1 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
                >
                  <span
                    className={`mt-0.5 shrink-0 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      isActive
                        ? 'text-[var(--site-accent-soft)]'
                        : 'text-[var(--site-text-muted)] group-hover:text-[var(--site-text-secondary)]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-display text-base font-semibold transition-colors ${
                        isActive
                          ? 'text-[var(--site-text)]'
                          : 'text-[var(--site-text-secondary)] group-hover:text-[var(--site-text)]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--site-text-secondary)]">
                      {step.description}
                    </p>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="mt-2 text-xs leading-relaxed text-[var(--site-accent-soft)]"
                      >
                        {step.detail}
                      </motion.p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
