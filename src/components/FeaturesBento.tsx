import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarClock,
  Check,
  Clock3,
  Copy,
  Film,
  Hourglass,
  KeyRound,
  Lock,
  QrCode,
  ShieldBan,
  TrendingUp,
  Users,
} from 'lucide-react';
import { FocusBuddy3D } from './FocusBuddy3D';
import { QrMatrixSvg } from './QrMatrixSvg';

const FOCUS_TOPICS = [
  { label: 'General study', duration: '25 min' },
  { label: 'Engineering Mathematics', duration: '45 min' },
  { label: 'Thesis Writing', duration: '60 min' },
];

const INITIAL_APPS = [
  { name: 'Notes', allowed: true },
  { name: 'Calculator', allowed: true },
  { name: 'Instagram', allowed: false },
  { name: 'Netflix', allowed: false },
  { name: 'File Manager', allowed: false },
];

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.05,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function FeaturesBento() {
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [apps, setApps] = useState(INITIAL_APPS);
  const [copiedCode, setCopiedCode] = useState(false);
  const [reelsCount, setReelsCount] = useState(18);
  const [reelCap, setReelCap] = useState(20);
  const [bentoPasses, setBentoPasses] = useState(1);
  const [igUsedMins, setIgUsedMins] = useState(28);
  const [igLimitMins, setIgLimitMins] = useState(30);

  const toggleApp = (index: number) => {
    setApps((prev) =>
      prev.map((app, i) => (i === index ? { ...app, allowed: !app.allowed } : app)),
    );
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText('482-910');
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const allowedCount = apps.filter((a) => a.allowed).length;
  const blockedCount = apps.length - allowedCount;

  return (
    <section id="features" className="py-14 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-[660px] sm:mb-12"
        >
          <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
            01. Capabilities
          </p>
          <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
            Build a routine that protects your attention.
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:mt-4 sm:text-base">
            Evolve pairs Focus &amp; Today views with a Reel Limiter, per-app Timers unlocked only with Emergency Passes, Pomodoro presets, rim-lit Liquid Glass UI, 10 themes, 5 timer dials, 5 animal buddies, and Rooms QR login.
          </p>
        </motion.div>

        {/* Asymmetric 3-Column Bento Grid — single-elevation with hairline internal dividers */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* 1. Marquee Card (2 cols): Focused sessions */}
          <motion.article
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-2"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-[340px]">
                <Clock3 className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                  Focused sessions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                  Choose a session length, pick your study topic, and give one task your full attention.
                </p>
              </div>

              <div className="w-full border-t border-[var(--site-divider)] pt-4 sm:w-[270px] sm:shrink-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <p className="mb-2.5 text-xs font-medium text-[var(--site-text-muted)]">
                  Select session focus
                </p>
                <div className="flex flex-col gap-1.5">
                  {FOCUS_TOPICS.map((topic, idx) => {
                    const active = selectedTopic === idx;
                    return (
                      <button
                        key={topic.label}
                        type="button"
                        onClick={() => setSelectedTopic(idx)}
                        className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-left text-xs font-medium transition-colors duration-150 active:scale-[0.98] touch-manipulation ${
                          active
                            ? 'site-primary-btn'
                            : 'bg-[var(--site-control-bg)] text-[var(--site-text-secondary)] hover:bg-[var(--site-control-hover)] hover:text-[var(--site-text)]'
                        }`}
                      >
                        <span className="truncate">{topic.label}</span>
                        <span
                          className={`ml-2 shrink-0 font-mono text-[11px] tabular-nums ${
                            active ? 'opacity-90' : 'text-[var(--site-text-muted)]'
                          }`}
                        >
                          {topic.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.article>

          {/* 2. Stricter mode */}
          <motion.article
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7"
          >
            <div>
              <Lock className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                Stricter mode
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                No pause, Settings is blocked, and emergency exit requires a countdown wait plus typing EXIT.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-[var(--site-divider)] pt-4 text-xs text-[var(--site-text-muted)]">
              <span>No pause</span>
              <span aria-hidden="true">·</span>
              <span>EXIT confirmation</span>
            </div>
          </motion.article>

          {/* 3. Study plan */}
          <motion.article
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7"
          >
            <div>
              <CalendarClock
                className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                Study plan
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                Set weekly study blocks that start automatically at their scheduled time with your chosen app group.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-[var(--site-divider)] pt-4 text-xs text-[var(--site-text-muted)]">
              <span>Recurring blocks</span>
              <span aria-hidden="true">·</span>
              <span>Custom app groups</span>
            </div>
          </motion.article>

          {/* 4. Marquee Card (2 cols): Block distracting apps */}
          <motion.article
            custom={3}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-2"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-[340px]">
                <ShieldBan
                  className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                  Block distracting apps
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                  Choose the apps you want available in your allowlist. During a session, other apps stay out of reach.
                </p>
                <p className="mt-5 font-mono text-xs text-[var(--site-text-muted)] tabular-nums">
                  {allowedCount} allowed · {blockedCount} blocked during session
                </p>
              </div>

              <div className="w-full border-t border-[var(--site-divider)] pt-4 sm:w-[290px] sm:shrink-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <p className="mb-2.5 text-xs font-medium text-[var(--site-text-muted)]">
                  Tap an app to test allowlist
                </p>
                <div className="divide-y divide-[var(--site-divider)]">
                  {apps.map((app, idx) => (
                    <button
                      key={app.name}
                      type="button"
                      onClick={() => toggleApp(idx)}
                      className="flex min-h-[42px] w-full items-center justify-between py-2 text-left text-xs transition-colors hover:text-[var(--site-text)] touch-manipulation"
                    >
                      <span className="font-medium text-[var(--site-text)]">{app.name}</span>
                      <span
                        className={`font-mono text-[11px] font-medium ${
                          app.allowed
                            ? 'text-[var(--site-accent-mint)]'
                            : 'text-[var(--site-text-muted)]'
                        }`}
                      >
                        {app.allowed ? 'Allowed' : 'Blocked'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* 5. Reel Limiter (1 col) */}
          <motion.article
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7"
          >
            <div>
              <Film
                className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                Reel limiter
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                Set a daily cap on short-form Reels &amp; Shorts scrolling so quick breaks never turn into an hour.
              </p>
              <div className="mt-5 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-[var(--site-text)] tabular-nums">
                    {reelsCount} / {reelCap} reels
                  </span>
                  <span
                    className={`font-mono text-[11px] font-medium ${
                      reelsCount >= reelCap
                        ? 'text-[var(--site-warn)]'
                        : 'text-[var(--site-accent-mint)]'
                    }`}
                  >
                    {reelsCount >= reelCap ? 'Blocked' : 'Active'}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--site-divider)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (reelsCount / Math.max(1, reelCap)) * 100)}%`,
                      backgroundColor:
                        reelsCount >= reelCap ? 'var(--site-warn)' : 'var(--site-accent)',
                    }}
                  />
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {reelsCount >= reelCap ? (
                    <button
                      type="button"
                      disabled={bentoPasses <= 0}
                      onClick={() => {
                        if (bentoPasses <= 0) return;
                        setBentoPasses((p) => p - 1);
                        setReelCap((c) => c + 10);
                      }}
                      className="site-primary-btn inline-flex min-h-[34px] flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 text-[11px] font-semibold disabled:opacity-45 touch-manipulation"
                    >
                      <KeyRound className="h-3 w-3" aria-hidden="true" />
                      <span>Use 1 pass (+10)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setReelsCount((c) => Math.min(reelCap, c + 1))}
                      className="inline-flex min-h-[34px] flex-1 items-center justify-center rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-2.5 text-[11px] font-semibold text-[var(--site-text)] hover:bg-[var(--site-control-hover)] touch-manipulation"
                    >
                      Simulate +1 scroll
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-[var(--site-divider)] pt-4 text-xs text-[var(--site-text-muted)]">
              <span>Daily cap</span>
              <span aria-hidden="true">·</span>
              <span>Stops doomscrolling</span>
            </div>
          </motion.article>

          {/* 6. Marquee Card (2 cols): App Timers & Emergency Pass Unlock */}
          <motion.article
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-2"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[350px]">
                <Hourglass
                  className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                  App timers · Emergency pass lock
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                  Set how much time you can spend in a particular app each day. Once the timer ends, the app gets blocked — and can only be unlocked by spending an Emergency Pass.
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--site-text-muted)] tabular-nums">
                  <KeyRound className="h-3.5 w-3.5 text-[var(--site-warn)]" aria-hidden="true" />
                  <span>Emergency passes left: {bentoPasses}</span>
                </p>
              </div>

              <div className="w-full border-t border-[var(--site-divider)] pt-4 sm:w-[290px] sm:shrink-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="flex items-center justify-between text-xs font-medium text-[var(--site-text-muted)]">
                  <span>Instagram timer</span>
                  <span
                    className={`font-mono text-[11px] font-medium tabular-nums ${
                      igUsedMins >= igLimitMins
                        ? 'text-[var(--site-warn)]'
                        : 'text-[var(--site-text)]'
                    }`}
                  >
                    {igUsedMins}m / {igLimitMins}m
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--site-divider)]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (igUsedMins / Math.max(1, igLimitMins)) * 100)}%`,
                      backgroundColor:
                        igUsedMins >= igLimitMins ? 'var(--site-warn)' : '#e1306c',
                    }}
                  />
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[var(--site-text-secondary)]">
                  {igUsedMins >= igLimitMins
                    ? 'Limit hit — Instagram is blocked until tomorrow unless you spend 1 Emergency Pass.'
                    : 'Tap below to simulate hitting your daily limit.'}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  {igUsedMins >= igLimitMins ? (
                    <button
                      type="button"
                      disabled={bentoPasses <= 0}
                      onClick={() => {
                        if (bentoPasses <= 0) return;
                        setBentoPasses((p) => p - 1);
                        setIgLimitMins((m) => m + 10);
                      }}
                      className="site-primary-btn inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold disabled:opacity-45 touch-manipulation"
                    >
                      <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {bentoPasses > 0 ? 'Unlock with 1 pass (+10m)' : 'No passes left'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIgUsedMins((m) => Math.min(igLimitMins, m + 2))}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3 text-xs font-semibold text-[var(--site-text)] hover:bg-[var(--site-control-hover)] touch-manipulation"
                    >
                      <Lock className="h-3.5 w-3.5 text-[var(--site-warn)]" aria-hidden="true" />
                      <span>Use remaining 2m</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.article>

          {/* 7. 12-week Dashboard */}
          <motion.article
            custom={4}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7"
          >
            <div>
              <TrendingUp
                className="mb-4 h-5 w-5 text-[var(--site-accent-mint)]"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                Deep progress insights
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                See your 12-week consistency grid, peak focus hours, subject breakdown, and earned emergency passes.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-[var(--site-divider)] pt-4 text-xs text-[var(--site-text-muted)]">
              <span>12-week grid</span>
              <span aria-hidden="true">·</span>
              <span>Emergency passes</span>
            </div>
          </motion.article>

          {/* 6. Marquee Card (2 cols): Focus with friends — QR login + Join code + Buddies */}
          <motion.article
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardVariants}
            whileHover={{ y: -2, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-2"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[350px]">
                <Users className="mb-4 h-5 w-5 text-[var(--site-accent-soft)]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--site-text)]">
                  Focus with friends · QR &amp; Buddies
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
                  Join any study room with a QR scan or 6-digit join code — co-focus alongside your Cat, Dog, Panda, Rabbit, or Fox buddy in 2D, 3D Flat, or 3D.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex -space-x-1.5">
                    <FocusBuddy3D buddyId="cat" buddyStyle="3d" state="running" size={32} />
                    <FocusBuddy3D buddyId="dog" buddyStyle="3d" state="running" size={32} />
                    <FocusBuddy3D buddyId="panda" buddyStyle="3d" state="running" size={32} />
                    <FocusBuddy3D buddyId="rabbit" buddyStyle="3d" state="running" size={32} />
                    <FocusBuddy3D buddyId="fox" buddyStyle="3d" state="running" size={32} />
                  </div>
                  <span className="text-xs text-[var(--site-text-muted)]">
                    5 buddies synced in-room
                  </span>
                </div>
              </div>

              <div className="w-full border-t border-[var(--site-divider)] pt-4 sm:w-[290px] sm:shrink-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="flex items-center justify-between text-xs font-medium text-[var(--site-text-muted)]">
                  <span>Rooms QR &amp; Code</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--site-accent-mint)]">
                    <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>evolve://join</span>
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-3.5">
                  <QrMatrixSvg value="evolve://join/482-910" size={76} className="shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-lg font-semibold tracking-wider text-[var(--site-text)] tabular-nums">
                      482-910
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="mt-2 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3 text-xs font-semibold text-[var(--site-text)] transition-colors active:scale-95 hover:bg-[var(--site-control-hover)] touch-manipulation"
                    >
                      {copiedCode ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[var(--site-accent-mint)]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy join code</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
