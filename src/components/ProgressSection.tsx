import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

const WEEKLY_PRESETS = [
  {
    id: 'steady',
    label: 'Steady week',
    bars: [34, 57, 45, 78, 62, 92, 72],
    minutes: [25, 45, 35, 65, 50, 80, 60],
    focusTime: '06h',
    sessions: '09',
    streak: '07',
  },
  {
    id: 'exam',
    label: 'Exam sprint',
    bars: [58, 72, 66, 88, 84, 96, 79],
    minutes: [90, 115, 105, 145, 135, 160, 125],
    focusTime: '14h',
    sessions: '18',
    streak: '12',
  },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const PRIVACY_PROMISES = [
  {
    title: 'We never sell your data. Not now, not ever.',
    detail: 'Zero data brokers, zero ad profiling, zero hidden telemetry.',
  },
  {
    title: 'Everything stays on your phone',
    detail: 'Your focus history, settings, app groups and study timetable are stored locally on your device.',
  },
  {
    title: 'No ads, no analytics, no accounts',
    detail: 'Install and start focusing immediately without creating an account or handing over personal details.',
  },
];

export function ProgressSection() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [selectedDayIdx, setSelectedDayIdx] = useState(5);
  const current = WEEKLY_PRESETS[presetIdx];
  const chartRef = useRef<HTMLDivElement>(null);
  const isChartInView = useInView(chartRef, { once: true, amount: 0.25 });

  return (
    <section id="privacy" className="py-14 sm:py-24">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Left Column: Interactive Progress Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-3xl p-6 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <strong className="block font-display text-lg font-semibold text-[var(--site-text)]">
                Your focus, over time
              </strong>
              <span className="font-mono text-xs text-[var(--site-text-secondary)] tabular-nums">
                {DAYS[selectedDayIdx]} · {current.minutes[selectedDayIdx]}m focused
              </span>
            </div>

            <div
              role="group"
              aria-label="Preview weekly routine"
              className="flex items-center gap-1 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1"
            >
              {WEEKLY_PRESETS.map((preset, idx) => {
                const active = presetIdx === idx;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPresetIdx(idx)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 touch-manipulation ${
                      active
                        ? 'site-primary-btn'
                        : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={chartRef}
            aria-label="Illustrative weekly focus chart"
            className="flex h-[164px] items-end gap-2 border-b border-[var(--site-divider)] px-1 pb-4 sm:gap-3 sm:px-2 sm:pb-5"
          >
            {current.bars.map((heightPct, idx) => {
              const selected = selectedDayIdx === idx;
              return (
                <button
                  key={DAYS[idx]}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  aria-label={`${DAYS[idx]} ${current.minutes[idx]} minutes`}
                  className="flex h-full flex-1 cursor-pointer items-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] touch-manipulation"
                >
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: isChartInView ? heightPct / 100 : 0 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      height: '100%',
                      transformOrigin: 'bottom',
                      backgroundColor: selected ? 'var(--site-accent)' : 'var(--site-bar-muted)',
                    }}
                    className="w-full rounded-t-md rounded-b-[2px] transition-colors duration-150 hover:opacity-90"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex justify-around pt-2.5 text-[11px] font-medium text-[var(--site-text-muted)]">
            {DAYS.map((day, idx) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDayIdx(idx)}
                className={`min-h-[32px] px-1 transition-colors touch-manipulation ${
                  selectedDayIdx === idx
                    ? 'font-semibold text-[var(--site-text)]'
                    : 'hover:text-[var(--site-text)]'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 divide-x divide-[var(--site-divider)] border-t border-[var(--site-divider)] pt-4">
            <div className="pr-3">
              <b className="block font-display text-xl font-bold text-[var(--site-text)] tabular-nums">
                {current.focusTime}
              </b>
              <small className="text-xs text-[var(--site-text-muted)]">Focus time</small>
            </div>
            <div className="px-3">
              <b className="block font-display text-xl font-bold text-[var(--site-text)] tabular-nums">
                {current.sessions}
              </b>
              <small className="text-xs text-[var(--site-text-muted)]">Sessions</small>
            </div>
            <div className="pl-3">
              <b className="block font-display text-xl font-bold text-[var(--site-text)] tabular-nums">
                {current.streak}
              </b>
              <small className="text-xs text-[var(--site-text-muted)]">Day streak</small>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-[var(--site-text-muted)]">
            Illustrative preview — tap any day bar to inspect. Actual stats stay on your device.
          </p>
        </motion.div>

        {/* Right Column: Privacy Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium text-[var(--site-accent-mint)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>04. Privacy &amp; Storage</span>
          </p>
          <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
            We never sell your data. Not now, not ever.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:text-base">
            Evolve is built to protect your attention, not monetize it. Track your progress and build your streak knowing your habits stay yours.
          </p>

          <div className="mt-6 space-y-3 border-t border-[var(--site-divider)] pt-5">
            {PRIVACY_PROMISES.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-sm font-semibold text-[var(--site-text)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#download"
            className="glass-surface mt-6 inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-[var(--site-text)] transition-colors duration-150 active:scale-[0.98] hover:bg-[var(--site-control-hover)] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] sm:mt-7 sm:w-auto"
          >
            <span>Download Evolve</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--site-text-secondary)]" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
