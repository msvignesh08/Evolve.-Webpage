import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';

const FAQS = [
  {
    question: 'Do you collect or sell my data?',
    answer:
      'No. We never sell your data — not now, not ever. Evolve has no ads, no analytics, and no accounts. Your focus history, settings, app groups, and timetable stay on your phone.',
  },
  {
    question: 'Is Evolve available for Android?',
    answer:
      'Yes. This website is prepared for the Android APK build supplied with it.',
  },
  {
    question: 'Why does Evolve ask for multiple Android permissions?',
    answer:
      'Android sandboxes every app, so blocking distractions needs separate toggles: Usage Access detects blocked apps, Display Over Other Apps shows the shield screen, Optional Accessibility guards Stricter Mode, Notifications & Battery exemption keep your timer alive on One UI/MIUI/Poco/Moto, and Exact Alarms start Study Plan blocks. Open the Permissions tab in the navigation bar for full details on each toggle.',
  },
  {
    question: 'How do the Reel Limiter and App Timers work?',
    answer:
      'Set a daily cap on short-form Reels/Shorts scrolling with the Reel Limiter, and set a daily time limit for individual apps with App Timers. Once a limit is reached, that app is automatically blocked — and the only way to unlock extra time is by spending an Emergency Pass earned from completed focus sessions.',
  },
  {
    question: 'Can I customize dials, focus buddies, voice packs, and themes in Evolve?',
    answer:
      'Yes. Evolve includes 10 built-in themes, 5 selectable timer dials (12h Clock, Classic Ring, Chrono Ticks, Minimal Orbit, and Split Arc), Pomodoro presets with custom break lengths, 5 animal companions (Cat, Dog, Panda, Rabbit, and Fox) switchable across 2D, 3D Flat, and 3D styles, plus in-app Voice Packs and toggles for rim-lit Liquid Glass effects and motivational quotes. Try them live in the Demo tab above.',
  },
  {
    question: 'Can I study with friends via QR login or room codes?',
    answer:
      'Yes. Evolve Rooms support instant QR code scanning (evolve://join) as well as 6-digit room join codes — no account, login, or server setup needed. Your focus buddy sits alongside friends while everyone stays in flow.',
  },
  {
    question: 'Is this the final Play Store release?',
    answer:
      "No. The APK bundled with this starter website is a debug/testing build. Use a signed release APK for public distribution and follow Google Play's publishing requirements for the Play Store version.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-14 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 max-w-[660px] sm:mb-10"
        >
          <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-text-secondary)]">
            08. Questions
          </p>
          <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--site-text)]">
            Good to know.
          </h2>
          <p className="mt-3 text-[15px] text-[var(--site-text-secondary)] sm:text-base">
            A few details before you get started.
          </p>
        </motion.div>

        <div className="glass-surface max-w-[820px] divide-y divide-[var(--site-divider)] rounded-2xl px-5 sm:px-7">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[48px] w-full items-center justify-between gap-4 text-left touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-accent-soft)] sm:gap-6"
                >
                  <span className="font-display text-base font-semibold text-[var(--site-text)] sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                      isOpen
                        ? 'border-[var(--site-control-border)] bg-[var(--site-control-hover)] text-[var(--site-text)]'
                        : 'border-[var(--site-divider)] bg-[var(--site-control-bg)] text-[var(--site-text-secondary)]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="pr-10 pt-3 text-sm leading-relaxed text-[var(--site-text-secondary)] sm:pr-12"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
