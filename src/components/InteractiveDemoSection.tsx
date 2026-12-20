import { motion } from 'motion/react';
import {
  ChevronRight,
  Gift,
  Lock,
  Maximize2,
  QrCode,
  ShieldAlert,
  Smartphone,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FocusAppSimulator, FocusSimulatorControlledProps } from './FocusAppSimulator';
import {
  BUDDY_PROFILES,
  BUDDY_STYLES,
  DIAL_STYLES,
  THEMES,
  VOICE_PACKS,
} from './focusDemoTypes';
import { FocusBuddy3D } from './FocusBuddy3D';
import { previewVoicePack } from '../utils/voicePackAudio';
import { SiteThemeSwitcher } from './SiteThemeSwitcher';
import { SiteThemeId } from '../utils/siteThemes';

interface InteractiveDemoSectionProps extends FocusSimulatorControlledProps {
  siteTheme: SiteThemeId;
  onChangeSiteTheme: (theme: SiteThemeId) => void;
  onOpenFullScreen: () => void;
  onTriggerBlockedPopup: () => void;
}

export function InteractiveDemoSection({
  siteTheme,
  onChangeSiteTheme,
  onOpenFullScreen,
  onTriggerBlockedPopup,
  ...simProps
}: InteractiveDemoSectionProps) {
  const {
    activeTab,
    setActiveTab,
    themeId,
    setThemeId,
    dialStyle,
    setDialStyle,
    buddyId,
    setBuddyId,
    buddyStyle,
    setBuddyStyle,
    voicePackId,
    setVoicePackId,
    glassEffect,
    setGlassEffect,
    vibrantColour,
    setVibrantColour,
    showQuotes,
    setShowQuotes,
    stricterMode,
    setStricterMode,
    setShowAllowedAppsScreen,
  } = simProps;

  const activeTheme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  const handleOpenBlockedPopup = () => {
    onTriggerBlockedPopup();
    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
      onOpenFullScreen();
    }
  };

  return (
    <section
      id="demo"
      className="site-demo-section border-y border-[var(--site-divider)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 md:flex-row md:items-end"
        >
          <div className="max-w-[660px]">
            <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
              02. Interactive App Demo
            </p>
            <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
              Try Evolve before you install.
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:mt-4 sm:text-base">
              Explore every screen — Focus &amp; Today views (try the Reel Limiter &amp; App Timers with Emergency Pass unlock), Pomodoro presets, Liquid Glass rim lighting, 10 themes, 5 timer dials, 5 buddies, Voice Packs, and QR login.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SiteThemeSwitcher
              siteTheme={siteTheme}
              onChangeSiteTheme={onChangeSiteTheme}
              variant="popover"
            />
            <button
              type="button"
              onClick={onOpenFullScreen}
              className="site-primary-btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] hover:brightness-110 touch-manipulation"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              <span>Open 1:1 full-screen demo</span>
            </button>
          </div>
        </motion.div>

        {/* Mobile Quick Launch Banner for Android & iPhone */}
        <div className="glass-surface mb-6 rounded-3xl p-5 md:hidden">
          <div className="flex items-start gap-3">
            <span className="site-primary-btn grid h-10 w-10 shrink-0 place-items-center rounded-xl">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base font-bold text-[var(--site-text)]">
                Experience Evolve 1:1 on your phone
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                Launch the demo as a full-screen edge-to-edge app page with zero website borders.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenFullScreen}
            className="site-primary-btn mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-transform active:scale-[0.98] touch-manipulation"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            <span>Launch full-screen app demo</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Desktop / Tablet Framed Phone Simulator (always realistic dark hardware bezel) */}
          <div className="hidden flex-col items-center md:flex">
            <div className="focus-app-sim-root sim-phone-shell relative w-full max-w-[356px] rounded-[42px] p-3">
              <FocusAppSimulator {...simProps} />
            </div>
            <p className="mt-3 text-center text-[11px] text-[var(--site-text-muted)]">
              Interactive web simulation for preview purposes only.
            </p>
          </div>

          {/* Live Theme & UI/UX Controls */}
          <div className="flex flex-col gap-5">
            <div className="glass-surface rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
                    App theme &amp; UI/UX controls
                  </h3>
                  <p className="mt-1 text-xs text-[var(--site-text-secondary)]">
                    Change the Android app&apos;s look right here — changes sync to the 1:1 demo instantly.
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--site-text-muted)]">
                  {activeTheme.name}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {THEMES.map((t) => {
                  const selected = t.id === themeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setThemeId(t.id);
                        if (activeTab === 'home' && simProps.showAllowedAppsScreen) {
                          setShowAllowedAppsScreen(false);
                        }
                      }}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors active:scale-95 touch-manipulation ${
                        selected
                          ? 'bg-[var(--site-control-hover)] text-[var(--site-text)] ring-1'
                          : 'border-[var(--site-control-border)] bg-[var(--site-control-bg)] text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                      }`}
                      style={
                        selected
                          ? {
                              borderColor: t.accent,
                              boxShadow: `0 0 0 1px ${t.accent} inset`,
                            }
                          : undefined
                      }
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-[3px] border border-black/20"
                        style={{ backgroundColor: t.accent }}
                      />
                      <span>{t.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  {
                    label: 'Liquid Glass',
                    desc: 'Frosted rim-lit cards',
                    active: glassEffect,
                    onClick: () => setGlassEffect(!glassEffect),
                  },
                  {
                    label: 'Vibrant colour',
                    desc: 'Ambient glow & tinted cards',
                    active: vibrantColour,
                    onClick: () => setVibrantColour(!vibrantColour),
                  },
                  {
                    label: 'Motivational quotes',
                    desc: 'Dynamic quote banner',
                    active: showQuotes,
                    onClick: () => setShowQuotes(!showQuotes),
                  },
                  {
                    label: 'Stricter mode',
                    desc: 'No pause · EXIT lock',
                    active: stricterMode,
                    onClick: () => setStricterMode(!stricterMode),
                  },
                ].map((ctrl) => (
                  <button
                    key={ctrl.label}
                    type="button"
                    onClick={ctrl.onClick}
                    className="flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4 py-2.5 text-left transition-colors active:scale-[0.98] hover:border-[var(--site-control-border)] touch-manipulation"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-[var(--site-text)]">
                        {ctrl.label}
                      </span>
                      <span className="block text-[11px] text-[var(--site-text-muted)]">
                        {ctrl.desc}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-lg p-0.5 transition-colors ${
                        ctrl.active ? 'bg-[#16a34a]' : 'bg-[var(--site-control-border)]'
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded-[6px] bg-white shadow transition-transform ${
                          ctrl.active ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </span>
                  </button>
                ))}
              </div>

              {/* New Dials & Focus Buddies (2D / 3D Flat / 3D) */}
              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--site-divider)] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-[var(--site-text)]">Timer dial style</p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {DIAL_STYLES.map((d, idx) => {
                      const selected = d.id === dialStyle;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setDialStyle(d.id);
                            setShowAllowedAppsScreen(false);
                            setActiveTab('home');
                          }}
                          className={`min-h-[42px] rounded-xl border px-3 py-1.5 text-left transition-all active:scale-[0.98] touch-manipulation ${
                            idx === 0 ? 'col-span-2' : ''
                          } ${
                            selected
                              ? 'bg-[var(--site-control-hover)]'
                              : 'border-[var(--site-control-border)] bg-[var(--site-control-bg)] hover:bg-[var(--site-control-hover)]'
                          }`}
                          style={
                            selected
                              ? {
                                  borderColor: activeTheme.accent,
                                }
                              : undefined
                          }
                        >
                          <span className="block text-[11px] font-semibold text-[var(--site-text)]">
                            {d.name}
                          </span>
                          <span className="block text-[10px] text-[var(--site-text-muted)]">
                            {d.detail}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[var(--site-text)]">Focus Buddy</p>
                    <div className="flex items-center gap-1 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-0.5">
                      {BUDDY_STYLES.map((st) => {
                        const selected = st.id === buddyStyle;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => {
                              setBuddyStyle(st.id);
                              setShowAllowedAppsScreen(false);
                              setActiveTab('home');
                            }}
                            className={`rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors touch-manipulation ${
                              selected
                                ? 'bg-[var(--site-surface-bg)] text-[var(--site-text)] shadow-xs ring-1 ring-[var(--site-control-border)]'
                                : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                            }`}
                          >
                            {st.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-5 gap-1.5">
                    {BUDDY_PROFILES.map((b) => {
                      const selected = b.id === buddyId;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            setBuddyId(b.id);
                            setShowAllowedAppsScreen(false);
                            setActiveTab('home');
                          }}
                          className={`flex min-h-[68px] flex-col items-center justify-center rounded-xl border p-1 text-center transition-colors active:scale-[0.98] touch-manipulation ${
                            selected
                              ? 'bg-[var(--site-control-hover)]'
                              : 'border-[var(--site-control-border)] bg-[var(--site-control-bg)] hover:bg-[var(--site-control-hover)]'
                          }`}
                          style={
                            selected
                              ? {
                                  borderColor: activeTheme.accent,
                                }
                              : undefined
                          }
                        >
                          <FocusBuddy3D
                            buddyId={b.id}
                            buddyStyle={buddyStyle}
                            accent={activeTheme.accent}
                            ringTo={activeTheme.ringTo}
                            state={selected ? 'running' : 'ready'}
                            size={32}
                          />
                          <span className="mt-1 text-[10px] font-semibold text-[var(--site-text)]">
                            {b.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* In-App Voice Packs */}
              <div className="mt-5 border-t border-[var(--site-divider)] pt-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[var(--site-text)]">Voice Packs</p>
                    <p className="mt-0.5 text-[11px] text-[var(--site-text-secondary)]">
                      Audio cues for session start, mid-session focus &amp; completion.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => previewVoicePack(voicePackId, 'preview')}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3 py-1.5 text-[11px] font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] touch-manipulation"
                  >
                    {voicePackId === 'silent' ? (
                      <VolumeX
                        className="h-3.5 w-3.5 text-[var(--site-text-muted)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Volume2
                        className="h-3.5 w-3.5 text-[var(--site-accent-mint)]"
                        aria-hidden="true"
                      />
                    )}
                    <span>Preview cue</span>
                  </button>
                </div>

                <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                  {VOICE_PACKS.map((vp) => {
                    const selected = vp.id === voicePackId;
                    return (
                      <button
                        key={vp.id}
                        type="button"
                        onClick={() => {
                          setVoicePackId(vp.id);
                          previewVoicePack(vp.id, 'preview');
                        }}
                        className={`min-h-[44px] rounded-xl border px-2.5 py-2 text-left transition-colors active:scale-[0.98] touch-manipulation ${
                          selected
                            ? 'bg-[var(--site-control-hover)]'
                            : 'border-[var(--site-control-border)] bg-[var(--site-control-bg)] hover:bg-[var(--site-control-hover)]'
                        }`}
                        style={
                          selected
                            ? {
                                borderColor: activeTheme.accent,
                              }
                            : undefined
                        }
                      >
                        <span className="block truncate text-[11px] font-semibold text-[var(--site-text)]">
                          {vp.name}
                        </span>
                        <span className="block truncate text-[9px] text-[var(--site-text-muted)]">
                          {vp.id === 'silent' ? 'Muted' : vp.id === 'zen-bell' ? 'Chime' : 'Voice'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive Scenario Shortcuts */}
            <div className="glass-surface rounded-3xl p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-[var(--site-text)]">
                Quick scenarios to test
              </h3>
              <p className="mt-1 text-xs text-[var(--site-text-secondary)]">
                Jump straight to key Evolve screens (opens full-screen on mobile).
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleOpenBlockedPopup}
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--site-text)] transition-colors active:scale-[0.98] hover:border-[var(--site-control-border)] hover:bg-[var(--site-control-hover)] touch-manipulation"
                >
                  <span className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-[var(--site-warn)]" aria-hidden="true" />
                    <span>Test blocked app overlay</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[var(--site-text-muted)]"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAllowedAppsScreen(false);
                    setActiveTab('rooms');
                    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
                      onOpenFullScreen();
                    }
                  }}
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--site-text)] transition-colors active:scale-[0.98] hover:border-[var(--site-control-border)] hover:bg-[var(--site-control-hover)] touch-manipulation"
                >
                  <span className="flex items-center gap-2">
                    <QrCode
                      className="h-4 w-4 text-[var(--site-accent-soft)]"
                      aria-hidden="true"
                    />
                    <span>Test Rooms QR login</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[var(--site-text-muted)]"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAllowedAppsScreen(false);
                    setActiveTab('dashboard');
                    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
                      onOpenFullScreen();
                    }
                  }}
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--site-text)] transition-colors active:scale-[0.98] hover:border-[var(--site-control-border)] hover:bg-[var(--site-control-hover)] touch-manipulation"
                >
                  <span className="flex items-center gap-2">
                    <TrendingUp
                      className="h-4 w-4 text-[var(--site-accent-mint)]"
                      aria-hidden="true"
                    />
                    <span>Inspect 12-week dashboard</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[var(--site-text-muted)]"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAllowedAppsScreen(false);
                    setActiveTab('settings');
                    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
                      onOpenFullScreen();
                    }
                  }}
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--site-text)] transition-colors active:scale-[0.98] hover:border-[var(--site-control-border)] hover:bg-[var(--site-control-hover)] touch-manipulation"
                >
                  <span className="flex items-center gap-2">
                    <Gift
                      className="h-4 w-4 text-[var(--site-accent-soft)]"
                      aria-hidden="true"
                    />
                    <span>Open Gift Vault &amp; Buddies</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[var(--site-text-muted)]"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('settings');
                    setShowAllowedAppsScreen(true);
                    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
                      onOpenFullScreen();
                    }
                  }}
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4 py-2.5 text-left text-xs font-semibold text-[var(--site-text)] transition-colors active:scale-[0.98] hover:border-[var(--site-control-border)] hover:bg-[var(--site-control-hover)] touch-manipulation sm:col-span-2"
                >
                  <span className="flex items-center gap-2">
                    <Lock
                      className="h-4 w-4 text-[var(--site-accent-soft)]"
                      aria-hidden="true"
                    />
                    <span>Configure allowed apps allowlist</span>
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[var(--site-text-muted)]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Local-First Privacy Note */}
            <div className="border-t border-[var(--site-divider)] px-1 pt-4">
              <p className="font-display text-sm font-semibold text-[var(--site-text)]">
                Local-first by architecture.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                No ads, no analytics, and no accounts required. Your focus history, settings, app groups, and study timetable stay on your phone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
