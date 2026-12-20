import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Gift, QrCode, ShieldCheck, Smile, Volume2, VolumeX } from 'lucide-react';
import {
  BUDDY_PROFILES,
  BUDDY_STYLES,
  BuddyId,
  BuddyStyleId,
  DIAL_STYLES,
  DialStyleId,
  VOICE_PACKS,
  VoicePackId,
} from './focusDemoTypes';
import { FocusBuddy3D } from './FocusBuddy3D';
import { QrMatrixSvg } from './QrMatrixSvg';
import { TimerDialSvg } from './TimerDialSvg';
import { previewVoicePack } from '../utils/voicePackAudio';

type PreviewVariant = 'buddies-3d' | 'qr-room' | 'timer-dial' | 'gift-vault';

interface ReleaseHighlight {
  id: string;
  title: string;
  subtitle: string;
  hint: string;
  icon: typeof Gift;
  variant: PreviewVariant;
}

const RELEASE_HIGHLIGHTS: ReleaseHighlight[] = [
  {
    id: 'buddies-3d',
    title: '01. Five Buddies in 2D, 3D Flat & 3D',
    subtitle: 'Cat, Dog, Panda, Rabbit & Fox across three switchable visual styles',
    hint: 'Switch any companion cleanly between 2D vector, layered 3D Flat planes, and sculpted 3D depth.',
    icon: Smile,
    variant: 'buddies-3d',
  },
  {
    id: 'qr-rooms',
    title: '02. QR Code Login & Room Joining',
    subtitle: 'Instant QR scan-to-join via evolve://join alongside 6-digit codes',
    hint: 'Scan a friend’s QR pass to enter a live co-focus room with zero account creation.',
    icon: QrCode,
    variant: 'qr-room',
  },
  {
    id: 'timer-dials',
    title: '03. Five Precision Timer Dial Faces',
    subtitle: '12h Clock, Classic Ring, Chrono Ticks, Minimal Orbit & Split Arc gauges',
    hint: 'Switch timer faces inside the rim-lit Liquid Glass dial card or Settings to match your focus rhythm.',
    icon: ShieldCheck,
    variant: 'timer-dial',
  },
  {
    id: 'gift-vault',
    title: '04. In-App Gift Vault & Drops',
    subtitle: 'Redeem gift passes, dial skins, buddy unlocks & voice packs on device',
    hint: 'View claimed drops, check your device fingerprint, and unlock gift rewards inside Evolve Settings.',
    icon: Gift,
    variant: 'gift-vault',
  },
];

interface UpcomingReleaseSectionProps {
  versionName?: string | null;
}

export function UpcomingReleaseSection({ versionName }: UpcomingReleaseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('buddies-3d');
  const [previewBuddy, setPreviewBuddy] = useState<BuddyId>('cat');
  const [previewBuddyStyle, setPreviewBuddyStyle] = useState<BuddyStyleId>('3d');
  const [previewDial, setPreviewDial] = useState<DialStyleId>('classic-clock');
  const [previewVoice, setPreviewVoice] = useState<VoicePackId>('calm-coach');
  const apkVersionLabel = versionName ? `v${versionName}` : 'v2.5.0';

  const activeVoiceObj = VOICE_PACKS.find((v) => v.id === previewVoice) ?? VOICE_PACKS[0];

  return (
    <section id="whats-next" className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 md:flex-row md:items-end"
        >
          <div className="max-w-[680px]">
            <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
              Latest release highlights · 2D / 3D Flat / 3D Buddies · Voice Packs · QR · Dials · Gifts
            </p>
            <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
              Refined UI/UX.{' '}
              <span className="text-[var(--site-text-secondary)]">Built for deep focus.</span>
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:mt-4 sm:text-base">
              Test the newest Evolve modules interactively — rim-lit Liquid Glass UI, five timer dials led by the 12h Clock face, five animal buddies in three render modes, Voice Packs, QR Room login, and the Gift Vault.
            </p>
          </div>

          <a
            href="#download"
            className="glass-surface inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] touch-manipulation"
          >
            <span>Install {apkVersionLabel} APK</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-[var(--site-text-secondary)]"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RELEASE_HIGHLIGHTS.map((mod, idx) => {
            const Icon = mod.icon;
            const isSelected = selectedId === mod.id;
            return (
              <motion.article
                key={mod.id}
                onClick={() => setSelectedId(mod.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`flex cursor-pointer flex-col justify-between rounded-3xl p-6 text-left transition-colors duration-150 ${
                  isSelected ? 'glass-surface-highlight' : 'glass-surface'
                }`}
              >
                <div className="w-full">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                        {mod.subtitle}
                      </p>
                    </div>
                    <Icon
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        isSelected
                          ? 'text-[var(--site-accent-soft)]'
                          : 'text-[var(--site-text-muted)]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {mod.variant === 'buddies-3d' && (
                    <div className="mt-5 space-y-2.5 border-t border-[var(--site-divider)] pt-4">
                      <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1">
                        {BUDDY_STYLES.map((st) => {
                          const activeStyle = previewBuddyStyle === st.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(mod.id);
                                setPreviewBuddyStyle(st.id);
                              }}
                              className={`min-h-[30px] rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors touch-manipulation ${
                                activeStyle
                                  ? 'site-primary-btn'
                                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                              }`}
                            >
                              {st.name}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-5 gap-1.5">
                        {BUDDY_PROFILES.map((b) => {
                          const active = previewBuddy === b.id;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(mod.id);
                                setPreviewBuddy(b.id);
                              }}
                              className={`flex min-h-[68px] flex-col items-center justify-center rounded-xl border p-1 transition-colors touch-manipulation ${
                                active
                                  ? 'border-[var(--site-accent)] bg-[var(--site-control-hover)]'
                                  : 'border-[var(--site-divider)] bg-[var(--site-well-bg)] hover:bg-[var(--site-control-hover)]'
                              }`}
                            >
                              <FocusBuddy3D
                                buddyId={b.id}
                                buddyStyle={previewBuddyStyle}
                                state={active ? 'running' : 'ready'}
                                size={34}
                              />
                              <span className="mt-1 text-[10px] font-semibold text-[var(--site-text)]">
                                {b.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {mod.variant === 'qr-room' && (
                    <div className="mt-5 flex items-center gap-4 border-t border-[var(--site-divider)] pt-4">
                      <QrMatrixSvg
                        value="evolve://join/482-910"
                        size={68}
                        className="shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs font-semibold text-[var(--site-accent-mint)]">
                          evolve://join/482-910
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[var(--site-text)]">
                          Scan QR or enter 482-910
                        </p>
                        <p className="mt-1 text-[11px] text-[var(--site-text-muted)]">
                          5 buddies co-focusing · Instant room sync
                        </p>
                      </div>
                    </div>
                  )}

                  {mod.variant === 'timer-dial' && (
                    <div className="mt-5 flex items-center gap-4 border-t border-[var(--site-divider)] pt-4">
                      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0e1116]">
                        <TimerDialSvg
                          dialStyle={previewDial}
                          progressRatio={0.76}
                          accent="#2563eb"
                          ringTo="#60a5fa"
                        />
                        <span className="absolute font-mono text-[11px] font-bold text-[#f1f5f9] tabular-nums">
                          25m
                        </span>
                      </div>
                      <div className="grid min-w-0 flex-1 grid-cols-2 gap-1.5">
                        {DIAL_STYLES.map((d, idx) => {
                          const active = previewDial === d.id;
                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(mod.id);
                                setPreviewDial(d.id);
                              }}
                              className={`min-h-[36px] rounded-xl border px-2.5 text-left text-[10px] font-semibold transition-all touch-manipulation ${
                                idx === 0 ? 'col-span-2' : ''
                              } ${
                                active
                                  ? 'border-[var(--site-accent)] bg-[var(--site-control-hover)] text-[var(--site-text)]'
                                  : 'border-[var(--site-divider)] bg-[var(--site-well-bg)] text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                              }`}
                            >
                              {d.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {mod.variant === 'gift-vault' && (
                    <div className="mt-5 divide-y divide-[var(--site-divider)] border-t border-[var(--site-divider)] pt-3">
                      <div className="flex items-center justify-between py-2 text-xs">
                        <span className="font-medium text-[var(--site-text)]">
                          Evolve Pro · Gift Drop
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[var(--site-accent-mint)]">
                          Claimed
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-2 text-xs">
                        <span className="font-medium text-[var(--site-text)]">
                          Fox 3D &amp; Voice Pack
                        </span>
                        <span className="font-mono text-[11px] text-[var(--site-accent-soft)]">
                          EVLV-2026
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[var(--site-text-muted)]">
                  {mod.hint}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* 05. In-App Voice Packs Interactive Spotlight Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface mt-4 rounded-3xl p-6"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="max-w-[460px]">
              <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
                05. In-App Voice Packs &amp; Focus Chimes
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                {activeVoiceObj.detail} — &ldquo;{activeVoiceObj.sampleLine}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {VOICE_PACKS.map((vp) => {
                const active = vp.id === previewVoice;
                return (
                  <button
                    key={vp.id}
                    type="button"
                    onClick={() => {
                      setPreviewVoice(vp.id);
                      previewVoicePack(vp.id, 'preview');
                    }}
                    className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors touch-manipulation ${
                      active
                        ? 'border-[var(--site-accent)] bg-[var(--site-control-hover)] text-[var(--site-text)]'
                        : 'border-[var(--site-divider)] bg-[var(--site-well-bg)] text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                    }`}
                  >
                    {vp.name}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => previewVoicePack(previewVoice, 'preview')}
                className="site-primary-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-transform active:scale-95 touch-manipulation"
              >
                {previewVoice === 'silent' ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Preview</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
