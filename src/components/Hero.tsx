import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { FocusBuddy3D } from './FocusBuddy3D';
import { FocusLogo } from './FocusLogo';
import { SiteThemeSwitcher } from './SiteThemeSwitcher';
import { SiteThemeId } from '../utils/siteThemes';

const SPEC_STRIP = [
  'App allowlist blocking',
  '5 buddies in 2D, 3D Flat & 3D',
  '4 timer dials & voice packs',
  'Rooms QR login',
];

interface HeroProps {
  onOpenDemo: () => void;
  siteTheme: SiteThemeId;
  onChangeSiteTheme: (theme: SiteThemeId) => void;
}

export function Hero({ onOpenDemo, siteTheme, onChangeSiteTheme }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const handleDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
      e.preventDefault();
      onOpenDemo();
    }
  };

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden pb-14 pt-10 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 text-xs font-medium text-[var(--site-text-secondary)] sm:text-sm">
              Evolve for Android · Zero ads · On-device privacy
            </p>

            <h1 className="max-w-[620px] text-balance font-display text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[var(--site-text)]">
              Make time for{' '}
              <span className="text-[var(--site-text-secondary)]">what matters.</span>
            </h1>

            <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:text-lg">
              An Android focus timer and app blocker built to keep social feeds out of reach. Pick Cat, Dog, Panda, Rabbit, or Fox in 2D, 3D Flat, or 3D, tune your dial and voice pack, and stay locked in.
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
                className="glass-surface inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold text-[var(--site-text)] transition-colors duration-150 active:scale-[0.98] hover:bg-[var(--site-control-hover)] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] sm:w-auto"
              >
                <Smartphone
                  className="h-4 w-4 text-[var(--site-text-secondary)]"
                  aria-hidden="true"
                />
                <span>Try interactive demo</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--site-text-muted)]">
              <span>10 app themes</span>
              <span aria-hidden="true">·</span>
              <span>4 timer dials</span>
              <span aria-hidden="true">·</span>
              <span>5 buddies (2D, 3D Flat, 3D)</span>
              <span aria-hidden="true">·</span>
              <span>Voice packs</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: cardY }}
            className="flex flex-col items-center justify-center lg:items-end"
          >
            <div className="glass-surface w-full max-w-[392px] overflow-hidden rounded-[28px] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-[var(--site-divider)] pb-4">
                <div className="flex items-center gap-3">
                  <FocusLogo className="h-8 w-8" />
                  <div>
                    <p className="font-display text-base font-bold tracking-tight text-[var(--site-text)]">
                      Evolve.
                    </p>
                    <p className="text-xs text-[var(--site-text-muted)]">
                      Make time for what matters.
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--site-accent-mint)]">
                  Ready
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[var(--site-divider)] py-3.5">
                <span className="text-xs text-[var(--site-text-secondary)]">
                  “Get yourself back on track.”
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <FocusBuddy3D buddyId="cat" buddyStyle="3d" state="running" size={32} />
                  <span className="font-mono text-[11px] text-[var(--site-text-secondary)]">
                    Cat · 3D
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center py-6">
                <div className="relative flex h-[152px] w-[152px] items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
                    <circle
                      cx="70"
                      cy="70"
                      r="58"
                      fill="none"
                      stroke="var(--site-track-stroke)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r="58"
                      fill="none"
                      stroke="var(--site-accent)"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 58}
                      strokeDashoffset={2 * Math.PI * 58 * 0.24}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-3xl font-bold tracking-tight text-[var(--site-text)] tabular-nums">
                      25:00
                    </span>
                    <span className="mt-1 font-mono text-[11px] text-[var(--site-text-muted)]">
                      25 min session
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[var(--site-divider)] border-y border-[var(--site-divider)] py-3.5 text-left">
                <div className="pr-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--site-text)]">
                    <Lock className="h-3.5 w-3.5 text-[var(--site-text-muted)]" aria-hidden="true" />
                    <span>Stricter mode</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--site-text-muted)]">
                    No pause · EXIT lock
                  </p>
                </div>
                <div className="pl-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--site-text)]">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[var(--site-accent-mint)]"
                      aria-hidden="true"
                    />
                    <span>On-device</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--site-text-muted)]">
                    Zero ads or accounts
                  </p>
                </div>
              </div>

              <a
                href="#demo"
                onClick={handleDemoClick}
                className="site-primary-btn mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all active:scale-[0.98] hover:brightness-110 touch-manipulation"
              >
                <span>Open interactive app demo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="border-y border-[var(--site-divider)] bg-[var(--site-well-bg)] py-3.5 sm:py-4">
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
