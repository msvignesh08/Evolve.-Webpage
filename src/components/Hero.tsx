import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Home as HomeIcon,
  Menu,
  SlidersHorizontal,
  Smartphone,
  Trophy,
  Users,
} from 'lucide-react';
import { SiteThemeSwitcher } from './SiteThemeSwitcher';
import { SiteThemeId } from '../utils/siteThemes';
import { TimerDialSvg } from './TimerDialSvg';
import { AndroidAppIcon } from './AndroidAppIcons';
import { POMODORO_PRESETS } from './focusDemoTypes';

const SPEC_STRIP = [
  'Focus & Today liquid-glass views',
  '12h clock dial & Pomodoro presets',
  '5 buddies in 2D, 3D Flat & 3D',
  'Rooms QR login & app blocking',
];

const HERO_ALLOWED_APPS = [
  { name: 'Calendar', color: '#2563eb' },
  { name: 'Camera', color: '#0f172a' },
  { name: 'Chrome', color: '#ef4444' },
  { name: 'Clock', color: '#3b82f6' },
  { name: 'Contacts', color: '#2563eb' },
];

interface HeroProps {
  onOpenDemo: () => void;
  siteTheme: SiteThemeId;
  onChangeSiteTheme: (theme: SiteThemeId) => void;
}

export function Hero({ onOpenDemo, siteTheme, onChangeSiteTheme }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [heroView, setHeroView] = useState<'focus' | 'today'>('focus');
  const [heroPresetId, setHeroPresetId] = useState<string>('classic');

  const activePreset =
    POMODORO_PRESETS.find((p) => p.id === heroPresetId) ?? POMODORO_PRESETS[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const handleDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
      e.preventDefault();
      onOpenDemo();
    }
  };

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden pb-14 pt-10 sm:pb-24 sm:pt-16">
        {/* Ambient liquid-glass optical halo */}
        <motion.div
          aria-hidden="true"
          style={{ y: orbY }}
          className="ambient-orb pointer-events-none absolute right-[8%] top-[6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(29,111,255,0.28)_0%,rgba(56,189,248,0.08)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 text-xs font-medium text-[var(--site-text-secondary)] sm:text-sm">
              Evolve for Android · Liquid Glass UI · On-device privacy
            </p>

            <h1 className="max-w-[620px] text-balance font-display text-[clamp(2.3rem,5.8vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.038em] text-[var(--site-text)]">
              Make time for{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(110deg, var(--site-accent-soft) 0%, var(--site-accent-pale) 45%, var(--site-text-secondary) 100%)',
                }}
              >
                what matters.
              </span>
            </h1>

            <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:text-lg">
              Crafted with luminous Apple-inspired liquid glass, specular rim lighting, and smooth motion. Lock in with the 12-hour clock dial, Pomodoro presets, Focus &amp; Today views, allowed apps, and 3D focus buddies.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#download"
                className="site-primary-btn inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.98] hover:brightness-110 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] sm:w-auto"
              >
                <span>Download for Android</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#demo"
                onClick={handleDemoClick}
                className="glass-surface inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-[var(--site-text)] transition-all duration-150 active:scale-[0.98] hover:brightness-110 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] sm:w-auto"
              >
                <Smartphone
                  className="h-4 w-4 text-[var(--site-text-secondary)]"
                  aria-hidden="true"
                />
                <span>Try interactive demo</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--site-text-muted)]">
              <span>Focus &amp; Today tabs</span>
              <span aria-hidden="true">·</span>
              <span>5 Pomodoro presets</span>
              <span aria-hidden="true">·</span>
              <span>5 timer dials</span>
              <span aria-hidden="true">·</span>
              <span>Zero ads</span>
            </div>
          </motion.div>

          {/* Recording-Faithful Liquid Glass Android Preview */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.56, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: cardY }}
            className="flex flex-col items-center justify-center lg:items-end"
          >
            <div
              className="sim-phone-shell relative w-full max-w-[368px] overflow-hidden rounded-[38px] border border-white/18 p-2.5"
              style={{
                background:
                  'linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(12,18,34,0.88) 28%, rgba(4,7,14,0.96) 100%)',
              }}
            >
              <div
                className="relative flex min-h-[590px] flex-col justify-between overflow-hidden rounded-[30px] px-4 pb-3 pt-3.5"
                style={{
                  background:
                    'radial-gradient(280px 220px at 88% 92%, rgba(29, 111, 255, 0.32), transparent 72%), radial-gradient(260px 200px at 50% 4%, rgba(37, 99, 235, 0.24), transparent 70%), #050811',
                }}
              >
                <div>
                  {/* Mini Status + Header matching recording */}
                  <div className="flex items-center justify-between text-[11px] font-semibold text-white/90">
                    <span className="tabular-nums">11:55</span>
                    <div className="h-3.5 w-3.5 rounded-full bg-black ring-1 ring-white/10" aria-hidden="true" />
                    <span className="text-[10px] tracking-tight text-white/80">5G · 100%</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5 text-white">
                    <Menu className="h-4 w-4 text-white/85" aria-hidden="true" />
                    <span className="text-base font-semibold tracking-tight">Home</span>
                  </div>

                  {/* Interactive Focus / Today Segmented Switcher */}
                  <div
                    role="tablist"
                    aria-label="Preview view switcher"
                    className="mt-3.5 inline-flex items-center gap-1 rounded-2xl border border-white/14 bg-white/[0.04] p-1 backdrop-blur-xl"
                  >
                    {(['focus', 'today'] as const).map((tab) => {
                      const active = heroView === tab;
                      return (
                        <button
                          key={tab}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setHeroView(tab)}
                          className={`relative min-h-[34px] rounded-xl px-4 py-1 text-xs font-semibold transition-colors touch-manipulation ${
                            active ? 'text-white' : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-preview-seg"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="site-primary-btn absolute inset-0 rounded-xl"
                            />
                          )}
                          <span className="relative z-10 capitalize">{tab}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {heroView === 'focus' ? (
                      <motion.div
                        key="hero-focus"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3.5 space-y-3"
                      >
                        {/* Brand lockup + Ready chip */}
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p
                              className="bg-clip-text font-display text-2xl font-bold leading-none tracking-tight text-transparent"
                              style={{
                                backgroundImage: 'linear-gradient(100deg, #60a5fa, #1d6fff)',
                              }}
                            >
                              Evolve<span className="text-white">.</span>
                            </p>
                            <p className="mt-1 text-[11px] text-slate-300/90">
                              Make time for what matters.
                            </p>
                          </div>
                          <span className="sim-liquid-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white">
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-200" aria-hidden="true" />
                            <span>Ready</span>
                          </span>
                        </div>

                        {/* STUDY TOPIC Card */}
                        <div className="sim-liquid-card rounded-2xl p-3">
                          <p className="text-[9px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                            Study topic
                          </p>
                          <div className="mt-1.5 rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-[11px] text-slate-400">
                            What are you studying?
                          </div>
                          <div className="mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
                            <span className="sim-liquid-chip shrink-0 rounded-xl px-2.5 py-1 text-[10px] font-medium text-white/90">
                              Engineering Mathematics
                            </span>
                            <span className="sim-liquid-chip shrink-0 rounded-xl px-2.5 py-1 text-[10px] font-medium text-white/90">
                              Basic Electronics
                            </span>
                          </div>
                        </div>

                        {/* Main 12-Hour Clock Dial Card */}
                        <div className="sim-liquid-card rounded-3xl p-3.5 text-center">
                          <div className="relative mx-auto flex h-[176px] w-[176px] items-center justify-center">
                            <TimerDialSvg
                              dialStyle="classic-clock"
                              progressRatio={0.88}
                              accent="#0f6eff"
                              ringTo="#4da3ff"
                            />
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                              <span className="font-display text-[30px] font-bold leading-none tracking-tight text-white tabular-nums">
                                {String(activePreset.focusMins).padStart(2, '0')}:00
                              </span>
                              <span className="mt-1.5 text-[9px] font-semibold tracking-[0.14em] text-slate-300 uppercase tabular-nums">
                                {activePreset.focusMins} min session
                              </span>
                            </div>
                          </div>

                          <div className="mt-2.5 text-left">
                            <p className="text-[9px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                              Pomodoro
                            </p>
                            <div className="mt-1.5 flex gap-1.5 overflow-x-auto pb-0.5">
                              {POMODORO_PRESETS.slice(0, 3).map((preset) => {
                                const selected = preset.id === activePreset.id;
                                return (
                                  <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() => setHeroPresetId(preset.id)}
                                    className={`shrink-0 rounded-xl px-2.5 py-1.5 text-[10px] font-semibold transition-all touch-manipulation ${
                                      selected
                                        ? 'site-primary-btn'
                                        : 'sim-liquid-chip text-slate-200 hover:text-white'
                                    }`}
                                  >
                                    {preset.label}
                                  </button>
                                );
                              })}
                            </div>
                            <p className="mt-1.5 text-[10px] text-slate-300/85">
                              {activePreset.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="hero-today"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-4 space-y-3"
                      >
                        {/* Quote Liquid Glass Card */}
                        <div className="sim-liquid-card rounded-2xl px-4 py-3.5 text-xs font-medium italic text-white/95">
                          &ldquo;Wrap up what&apos;s open, then call it a night.&rdquo;
                        </div>

                        {/* Daily Progress Card */}
                        <div className="sim-liquid-card rounded-2xl p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                              Daily progress
                            </span>
                            <span className="text-[11px] font-semibold text-white tabular-nums">
                              0m of 2h 0m
                            </span>
                          </div>
                          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-0 rounded-full bg-blue-500" />
                          </div>
                        </div>

                        {/* 3 Liquid Glass Metric Tiles */}
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: '0m', label: 'Today' },
                            { value: '0', label: 'Sessions' },
                            { value: '1', label: 'Emergency passes' },
                          ].map((stat) => (
                            <div
                              key={stat.label}
                              className="sim-liquid-card rounded-2xl px-2 py-3.5 text-center"
                            >
                              <b className="block font-display text-lg font-bold leading-none text-white tabular-nums">
                                {stat.value}
                              </b>
                              <small className="mt-1.5 block text-[9px] leading-tight text-slate-300">
                                {stat.label}
                              </small>
                            </div>
                          ))}
                        </div>

                        {/* Allowed Apps Default Card */}
                        <div className="sim-liquid-card rounded-2xl p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                              Allowed apps · Default
                            </span>
                            <a
                              href="#demo"
                              onClick={handleDemoClick}
                              className="text-[11px] font-semibold text-[#60a5fa] hover:underline"
                            >
                              Manage
                            </a>
                          </div>
                          <div className="mt-3.5 grid grid-cols-5 gap-1.5 text-center">
                            {HERO_ALLOWED_APPS.map((app) => (
                              <div key={app.name} className="flex flex-col items-center gap-1.5">
                                <AndroidAppIcon name={app.name} color={app.color} size={38} />
                                <span className="truncate text-[9px] font-medium text-slate-200">
                                  {app.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <a
                          href="#demo"
                          onClick={handleDemoClick}
                          className="site-primary-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-xs font-semibold transition-all hover:brightness-110 active:scale-[0.98]"
                        >
                          <span>Try full interactive app</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Floating Liquid Glass Bottom Dock matching recording */}
                <div className="sim-liquid-dock mt-3 grid grid-cols-5 items-center rounded-2xl px-1.5 py-1.5 text-[9px] font-medium">
                  {[
                    { label: 'Home', icon: HomeIcon, active: true },
                    { label: 'Rooms', icon: Users, active: false },
                    { label: 'Groups', icon: Trophy, active: false },
                    { label: 'Dashboard', icon: BarChart3, active: false },
                    { label: 'Settings', icon: SlidersHorizontal, active: false },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 ${
                          item.active
                            ? 'bg-white/[0.16] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                            : 'text-slate-400'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="border-y border-[var(--site-divider)] bg-[var(--site-well-bg)] py-3.5 backdrop-blur-xl sm:py-4">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 text-xs sm:px-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {SPEC_STRIP.map((item, idx) => (
              <div key={item} className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-semibold text-[var(--site-text-muted)] tabular-nums">
                  0{idx + 1}.
                </span>
                <span className="font-medium text-[var(--site-text)]">{item}</span>
              </div>
            ))}
          </div>

          <SiteThemeSwitcher
            siteTheme={siteTheme}
            onChangeSiteTheme={onChangeSiteTheme}
            variant="popover"
          />
        </div>
      </div>
    </>
  );
}
