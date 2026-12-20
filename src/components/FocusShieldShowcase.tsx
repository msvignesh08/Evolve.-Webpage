import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, BellOff, Lock, ShieldCheck, Smartphone } from 'lucide-react';

const DISTRACTION_FEED = [
  { app: 'Short Reels', detail: '34+ endless clips suggested with zero daily cap', time: 'now' },
  { app: 'Social Feed', detail: 'No app timer — hours slip away unnoticed', time: '1m' },
  { app: 'Video Stream', detail: 'Auto-play next episode queued in 5 seconds', time: '2m' },
];

const PROTECTED_TOOLS = [
  { app: 'Reel Limiter', detail: 'Daily reel cap stops endless scrolling automatically', status: 'Guarded' },
  { app: 'App Timers', detail: 'Blocks apps at limit · Unlock only via Emergency Pass', status: 'Locked' },
  { app: 'Notes & Calculator', detail: 'Allowed study utilities open during sessions', status: 'Allowed' },
];

interface FocusShieldShowcaseProps {
  versionName?: string | null;
}

export function FocusShieldShowcase({ versionName }: FocusShieldShowcaseProps) {
  const [shieldActive, setShieldActive] = useState(true);
  const versionLabel = versionName ? `v${versionName}` : 'v2.5.0';

  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
            05. Focus Shield
          </p>
          <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
            Turn phone noise into{' '}
            <span className="text-[var(--site-text-secondary)]">quiet focus.</span>
          </h2>
          <p className="mt-3.5 max-w-[490px] text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:mt-4 sm:text-base">
            Toggle the shield to compare how your phone behaves during a study block before you install Evolve.
          </p>

          {/* Segmented Mode Switch */}
          <div
            role="group"
            aria-label="Compare phone modes"
            className="mt-6 inline-flex w-full max-w-[380px] items-center gap-1 rounded-2xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1.5"
          >
            <button
              type="button"
              onClick={() => setShieldActive(false)}
              className={`min-h-[44px] flex-1 rounded-xl px-3 text-xs font-semibold transition-colors duration-150 touch-manipulation ${
                !shieldActive
                  ? 'bg-[var(--site-surface-bg)] text-[var(--site-text)] shadow-xs ring-1 ring-[var(--site-control-border)]'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              Without Evolve
            </button>
            <button
              type="button"
              onClick={() => setShieldActive(true)}
              className={`min-h-[44px] flex-1 rounded-xl px-3 text-xs font-semibold transition-colors duration-150 touch-manipulation ${
                shieldActive
                  ? 'site-primary-btn'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              With Evolve Shield
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#download"
              className="site-primary-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.98] hover:brightness-110 sm:w-auto touch-manipulation"
            >
              <span>Install Evolve {versionLabel}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="text-xs text-[var(--site-text-muted)]">
              On-device only · Zero accounts
            </span>
          </div>
        </motion.div>

        {/* Interactive Hairline Comparison Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className={`rounded-3xl p-6 transition-colors duration-200 sm:p-7 ${
            shieldActive ? 'glass-surface-highlight' : 'glass-surface'
          }`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--site-divider)] pb-4">
            <div className="flex items-center gap-2.5">
              {shieldActive ? (
                <ShieldCheck
                  className="h-5 w-5 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
              ) : (
                <Smartphone
                  className="h-5 w-5 text-[var(--site-text-secondary)]"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-display text-sm font-bold text-[var(--site-text)]">
                  {shieldActive ? 'Evolve Shield Active' : 'Unprotected Phone State'}
                </p>
                <p className="text-[11px] text-[var(--site-text-secondary)]">
                  {shieldActive
                    ? 'Only your study allowlist stays open'
                    : 'Every app competes for your attention'}
                </p>
              </div>
            </div>

            <span
              className={`font-mono text-xs font-medium ${
                shieldActive ? 'text-[var(--site-accent-mint)]' : 'text-[var(--site-warn)]'
              }`}
            >
              {shieldActive ? 'Locked in' : 'Scattered'}
            </span>
          </div>

          <div className="mt-2 min-h-[214px]">
            <AnimatePresence mode="wait">
              {shieldActive ? (
                <motion.div
                  key="protected"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="divide-y divide-[var(--site-divider)]"
                >
                  {PROTECTED_TOOLS.map((row) => (
                    <div
                      key={row.app}
                      className="flex items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-semibold text-[var(--site-text)] sm:text-sm">
                          {row.app}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[var(--site-text-secondary)]">
                          {row.detail}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[11px] font-medium ${
                          row.status === 'Blocked'
                            ? 'text-[var(--site-text-muted)]'
                            : 'text-[var(--site-accent-mint)]'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-3.5 text-[11px] text-[var(--site-text-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <Lock
                        className="h-3.5 w-3.5 text-[var(--site-accent-soft)]"
                        aria-hidden="true"
                      />
                      <span>All filtering runs locally on your phone</span>
                    </span>
                    <span className="font-mono tabular-nums text-[var(--site-text)]">45:00</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="unprotected"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="divide-y divide-[var(--site-divider)]"
                >
                  {DISTRACTION_FEED.map((row) => (
                    <div
                      key={row.app}
                      className="flex items-center justify-between gap-3 py-3.5 opacity-90"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-semibold text-[var(--site-text)] sm:text-sm">
                          {row.app}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[var(--site-text-secondary)]">
                          {row.detail}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[var(--site-warn)] tabular-nums">
                        {row.time}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between pt-3.5 text-[11px] text-[var(--site-text-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <BellOff
                        className="h-3.5 w-3.5 text-[var(--site-text-muted)]"
                        aria-hidden="true"
                      />
                      <span>Tap &ldquo;With Evolve Shield&rdquo; to lock distractions out.</span>
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
