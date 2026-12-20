import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileArchive,
  Info,
  Layers,
  Lock,
  Mail,
  Share2,
  ShieldAlert,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { FocusLogo } from './FocusLogo';
import { ANDROID_PERMISSIONS, NEVER_ACCESSED } from './PermissionsSection';
import { ApkInfoResponse } from '../utils/apkInfo';
import {
  InstallWarningModal,
  readSkipInstallWarning,
  writeSkipInstallWarning,
} from './InstallWarningModal';

interface DownloadSectionProps {
  apkInfo?: ApkInfoResponse | null;
}

type InspectorTab = 'package' | 'screens' | 'permissions' | 'files';

const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download & check SHA-256',
    body: 'Tap Download APK to save Evolve.apk, then match its SHA-256 checksum against the hash above before installing.',
  },
  {
    step: '02',
    title: 'Allow browser install',
    body: 'Open the verified APK from Android notifications and allow installs from your browser when prompted.',
  },
  {
    step: '03',
    title: 'Allow restricted access & open Evolve',
    body: 'On Android 13+, open App info -> ⋮ -> Allow restricted settings to enable Usage & Accessibility access, then start focusing.',
  },
];

const APP_SCREENS = [
  {
    module: '01 · Focus, Today & Dials',
    title: '5 Timer Dials, Pomodoro & Liquid Glass',
    detail: 'Switch between Focus & Today views, the 12h Clock dial, Pomodoro presets, 5 buddies, and voice cues in a rim-lit glass UI.',
  },
  {
    module: '02 · Focus Rooms QR',
    title: 'QR Login & Code Co-Focus',
    detail: 'Scan a friend’s evolve://join QR card or enter a 6-digit code with synced buddies.',
  },
  {
    module: '03 · Study Plan',
    title: 'Automated Timetable Blocks',
    detail: 'Recurring weekly schedules that launch your chosen app allowlist automatically.',
  },
  {
    module: '04 · 12-Week Dashboard',
    title: 'On-Device Progress & Passes',
    detail: 'Consistency heatmap, focused minutes, subject breakdown, and earned emergency passes.',
  },
  {
    module: '05 · Limits & Allowlist',
    title: 'Reel Limiter, App Timers & Allowlist',
    detail: 'Cap daily reel scrolling and set per-app timers — once blocked, apps unlock only by spending an Emergency Pass.',
  },
  {
    module: '06 · Themes & Gift Vault',
    title: '10 Themes, Voice Packs & Gift Drops',
    detail: 'Switch themes, buddy styles, and voice packs, and unlock rewards in the Gift Vault.',
  },
];

const APK_ENTRIES = [
  { name: 'classes.dex', detail: 'Kotlin 2.0.21 + Compose runtime & Material 3 bytecode', size: '3.42 MB' },
  { name: 'resources.arsc', detail: 'Compiled string tables, 10 theme palettes & adaptive styles', size: '1.18 MB' },
  { name: 'res/drawable-* & mipmap-*', detail: '98 vector UI assets, squircle icons & timer skins', size: '1.76 MB' },
  { name: 'AndroidManifest.xml', detail: 'evolve://join deep link, FocusGuardService & alarm receiver', size: '24 KB' },
  { name: 'META-INF/ (14 files)', detail: 'APK v2/v3 signing block, manifest digests & Kotlin metadata', size: '806 KB' },
];

export function DownloadSection({ apkInfo = null }: DownloadSectionProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('package');
  const [showGuide, setShowGuide] = useState(false);
  const [apkNotice, setApkNotice] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [refreshedApkInfo, setRefreshedApkInfo] = useState<ApkInfoResponse | null>(null);
  const [warningModalOpen, setWarningModalOpen] = useState(false);
  const [skipInstallWarning, setSkipInstallWarning] = useState<boolean>(() =>
    readSkipInstallWarning(),
  );

  const effectiveApkInfo = refreshedApkInfo ?? apkInfo;
  const liveSha256 = effectiveApkInfo?.sha256 || null;
  const isApkReady = Boolean(effectiveApkInfo?.available);
  const downloadHref = effectiveApkInfo?.downloadUrl || '/Evolve.apk';
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;
  const formattedSizeMb =
    effectiveApkInfo?.sizeBytes && effectiveApkInfo.sizeBytes > 0
      ? `${(effectiveApkInfo.sizeBytes / (1024 * 1024)).toFixed(2)} MB`
      : 'Pending APK';
  const displayApkName = 'Evolve.apk';
  const displayPackageName = effectiveApkInfo?.packageName || 'com.phantomstrange.evolve';
  const displayVersion = effectiveApkInfo?.versionName ? `v${effectiveApkInfo.versionName}` : 'v2.5.0';
  const displayVersionSuffix =
    effectiveApkInfo?.versionCode && effectiveApkInfo.versionCode > 0 ? ` (${effectiveApkInfo.versionCode})` : '';
  const displayMinAndroid = effectiveApkInfo?.minAndroidLabel || 'Android 8.0+';
  const displayFileCount = effectiveApkInfo?.fileCount ?? 115;
  const displayEntries =
    effectiveApkInfo?.entries && effectiveApkInfo.entries.length > 0 ? effectiveApkInfo.entries : APK_ENTRIES;

  const handleCopySha256 = async () => {
    if (!liveSha256) return;
    try {
      await navigator.clipboard.writeText(liveSha256);
      setCopiedHash(true);
      window.setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const triggerProgrammaticDownload = (targetUrl: string) => {
    const link = document.createElement('a');
    link.href = targetUrl;
    link.download = displayApkName;
    if (isEmbedded) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const executeDownload = async () => {
    setApkNotice(null);

    if (isApkReady) {
      setApkNotice('Download started. Match the SHA-256 checksum below before tapping Install.');
      setShowGuide(true);
      triggerProgrammaticDownload(downloadHref);
      return;
    }

    setChecking(true);
    try {
      const infoRes = await fetch('/api/apk-info', { cache: 'no-store' });
      if (infoRes.ok) {
        const latest = (await infoRes.json()) as ApkInfoResponse;
        setRefreshedApkInfo(latest);
        if (latest.available) {
          const targetUrl = latest.downloadUrl || '/Evolve.apk';
          setApkNotice('Download started. Match the SHA-256 checksum below before tapping Install.');
          setShowGuide(true);
          triggerProgrammaticDownload(targetUrl);
          return;
        }
      }

      setApkNotice(
        'No APK binary is uploaded on this server yet. Place Evolve.apk (or split .part001+ chunks) inside public/ to enable direct downloads.',
      );
      setShowGuide(true);
    } catch {
      setApkNotice(
        'No APK binary is uploaded on this server yet. Place Evolve.apk (or split .part001+ chunks) inside public/ to enable direct downloads.',
      );
      setShowGuide(true);
    } finally {
      setChecking(false);
    }
  };

  const handleDownloadButtonClick = () => {
    if (readSkipInstallWarning()) {
      void executeDownload();
      return;
    }
    setWarningModalOpen(true);
  };

  const handleContinueFromModal = () => {
    setWarningModalOpen(false);
    void executeDownload();
  };

  const handleWhyFromModal = () => {
    setWarningModalOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById('why-warning');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    }, 60);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Evolve for Android',
          text: 'Make time for what matters. Get yourself back on track with Evolve — focused sessions and smart app blocking. We never sell your data.',
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share unavailable; fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Ignore clipboard failure
    }
    setSharedFeedback(true);
    window.setTimeout(() => setSharedFeedback(false), 1800);
  };

  return (
    <section id="download" className="scroll-mt-16 py-12 sm:scroll-mt-20 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface relative overflow-hidden rounded-2xl p-5 sm:p-10"
        >
          {/* Top CTA Row */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
            <div className="max-w-[580px]">
              <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
                07. Download &amp; verify
              </p>
              <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
                Give your next hour a{' '}
                <span className="text-[var(--site-accent-soft)]">purpose.</span>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:mt-3.5 sm:text-base">
                Install Evolve on your Android phone and get yourself back on track. Make time for
                what matters — zero ads, zero accounts, and we never sell your data.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col items-stretch sm:items-start lg:w-auto lg:min-w-[248px] lg:items-center">
              <button
                type="button"
                onClick={handleDownloadButtonClick}
                disabled={checking}
                className="site-primary-btn inline-flex min-h-[50px] w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] hover:brightness-110 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] disabled:opacity-70 lg:w-auto"
              >
                <span>{checking ? 'Checking APK...' : 'Download APK'}</span>
                <Download className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="mt-2.5 flex items-center justify-center gap-2 text-xs text-[var(--site-text-secondary)]">
                <span>{displayMinAndroid}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formattedSizeMb}</span>
                <span aria-hidden="true">·</span>
                <span>Zero data sold</span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={() => setShowGuide((prev) => !prev)}
                  aria-expanded={showGuide}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[var(--site-accent-soft)] underline-offset-4 hover:underline touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
                >
                  <span>{showGuide ? 'Hide install guide' : 'How to install & verify'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showGuide ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[var(--site-text-secondary)] transition-colors hover:text-[var(--site-text)] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
                >
                  {sharedFeedback ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[var(--site-accent-mint)]"
                        aria-hidden="true"
                      />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Share page</span>
                    </>
                  )}
                </button>
              </div>

              {skipInstallWarning && (
                <button
                  type="button"
                  onClick={() => {
                    writeSkipInstallWarning(false);
                    setSkipInstallWarning(false);
                    setWarningModalOpen(true);
                  }}
                  className="mt-1 text-[11px] font-medium text-[var(--site-text-muted)] underline-offset-4 hover:text-[var(--site-text)] hover:underline touch-manipulation"
                >
                  Show install heads-up again
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {apkNotice && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--site-control-border)] bg-[var(--site-well-bg)] px-4 py-3 text-xs leading-relaxed text-[var(--site-text)]"
              >
                <div className="flex items-start gap-2.5">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                    aria-hidden="true"
                  />
                  <span>{apkNotice}</span>
                </div>
                {isApkReady && (
                  <a
                    href="/api/download-apk"
                    download={displayApkName}
                    target={isEmbedded ? '_blank' : undefined}
                    rel={isEmbedded ? 'noopener noreferrer' : undefined}
                    className="shrink-0 font-semibold text-[var(--site-accent-soft)] underline underline-offset-4 hover:opacity-80"
                  >
                    Direct download link
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* APK Package Inspector (Hairline-Divided Architectural Section) */}
          <div className="mt-8 border-t border-[var(--site-divider)] pt-7">
            {/* APK Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
              <div className="flex items-center gap-3.5">
                <FocusLogo className="h-11 w-11 sm:h-12 sm:w-12" />
                <div>
                  <h3 className="font-display text-base font-bold tracking-tight text-[var(--site-text)] sm:text-lg">
                    {displayApkName}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--site-text-secondary)] sm:text-xs">
                    {displayPackageName} · {displayVersion}
                    {displayVersionSuffix} · {formattedSizeMb}
                  </p>
                </div>
              </div>

              {isApkReady ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--site-control-border)] bg-[var(--site-well-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--site-accent-mint)]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Verified APK</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--site-control-border)] bg-[var(--site-well-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--site-text-secondary)]">
                  <Info
                    className="h-3.5 w-3.5 shrink-0 text-[var(--site-accent-soft)]"
                    aria-hidden="true"
                  />
                  <span>Awaiting APK</span>
                </div>
              )}
            </div>

            {/* Segmented 4-Tab Bar */}
            <div
              role="tablist"
              aria-label="APK package details"
              className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1 sm:grid-cols-4"
            >
              {(
                [
                  { id: 'package', label: 'Package Info', icon: Info },
                  { id: 'screens', label: 'Screens (6)', icon: Layers },
                  {
                    id: 'permissions',
                    label: `Permissions (${ANDROID_PERMISSIONS.length})`,
                    icon: ShieldAlert,
                  },
                  { id: 'files', label: `APK Files (${displayFileCount})`, icon: FileArchive },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors duration-150 touch-manipulation sm:px-3 ${
                      selected
                        ? 'bg-[var(--site-surface-bg)] text-[var(--site-text)] shadow-xs ring-1 ring-[var(--site-control-border)]'
                        : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            <div className="mt-4">
              {activeTab === 'package' && (
                <div className="overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)]">
                  <div className="grid grid-cols-1 divide-y divide-[var(--site-divider)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="px-4 py-3.5">
                      <p className="text-[11px] font-medium text-[var(--site-text-muted)]">
                        Build Toolchain
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-[var(--site-text)]">
                        AGP 8.7.3
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--site-text-secondary)]">
                        Gradle 8.11.1
                      </p>
                    </div>

                    <div className="px-4 py-3.5">
                      <p className="text-[11px] font-medium text-[var(--site-text-muted)]">
                        Kotlin / UI
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-[var(--site-text)]">
                        Kotlin 2.0.21
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--site-text-secondary)]">
                        Compose + Material 3
                      </p>
                    </div>

                    <div className="px-4 py-3.5">
                      <p className="text-[11px] font-medium text-[var(--site-text-muted)]">
                        Deep Link &amp; Role
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-[var(--site-text)]">
                        evolve://join
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--site-text-secondary)]">
                        Launcher + Guard
                      </p>
                    </div>
                  </div>

                  {/* SHA-256 Checksum Bar */}
                  <div className="flex flex-col gap-3 border-t border-[var(--site-divider)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[var(--site-text-muted)]">
                        SHA-256 Checksum{' '}
                        {liveSha256 ? (
                          <span className="text-[var(--site-accent-mint)]">
                            · Live Server Binary
                          </span>
                        ) : (
                          <span>· Auto-computed when Evolve.apk is added</span>
                        )}
                      </p>
                      <p
                        className={`allow-select mt-1 truncate font-mono text-xs ${
                          liveSha256
                            ? 'text-[var(--site-text)]'
                            : 'text-[var(--site-text-secondary)]'
                        }`}
                      >
                        {liveSha256 || 'Place Evolve.apk in public/ to generate live SHA-256'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopySha256}
                      disabled={!liveSha256}
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3.5 text-xs font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] disabled:cursor-not-allowed disabled:opacity-45 sm:self-auto touch-manipulation"
                    >
                      {copiedHash ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[var(--site-accent-mint)]"
                            aria-hidden="true"
                          />
                          <span className="text-[var(--site-accent-mint)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'screens' && (
                <div className="grid grid-cols-1 divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
                  {APP_SCREENS.map((item) => (
                    <div key={item.module} className="px-4 py-4">
                      <p className="font-mono text-[11px] font-medium text-[var(--site-accent-soft)]">
                        {item.module}
                      </p>
                      <p className="mt-1 font-display text-xs font-bold text-[var(--site-text)] sm:text-sm">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[var(--site-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'permissions' && (
                <div className="space-y-4">
                  {/* Awareness Intro Strip */}
                  <div className="rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[var(--site-text)]">
                        Why Evolve asks for multiple Android permissions
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] font-semibold text-[var(--site-accent-mint)]">
                          100% On-Device · Zero Tracking
                        </span>
                        <a
                          href="#permissions"
                          className="font-mono text-[11px] font-semibold text-[var(--site-accent-soft)] underline-offset-4 hover:underline"
                        >
                          Full guide ↑
                        </a>
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                      Android sandboxes apps strictly, so blocking distractions requires separate
                      system toggles. Every permission below stays on your phone and can be toggled
                      off in Android Settings.
                    </p>
                  </div>

                  {/* Detailed Permission Breakdown Grid */}
                  <div className="grid grid-cols-1 divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] md:grid-cols-2 md:divide-x">
                    {ANDROID_PERMISSIONS.map((perm) => (
                      <div key={perm.id} className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-sm font-bold text-[var(--site-text)]">
                            {perm.name}
                          </h4>
                          <span className="font-mono text-[10px] font-semibold text-[var(--site-accent-mint)]">
                            {perm.scope}
                          </span>
                        </div>

                        <div className="mt-3 space-y-1.5 text-[11px] leading-relaxed">
                          <p className="text-[var(--site-text-secondary)]">
                            <strong className="text-[var(--site-text)]">What it asks for:</strong>{' '}
                            {perm.asksFor}
                          </p>
                          <p className="text-[var(--site-text-secondary)]">
                            <strong className="text-[var(--site-text)]">How Evolve uses it:</strong>{' '}
                            {perm.usedFor}
                          </p>
                          <p className="border-t border-[var(--site-divider)] pt-2 text-[var(--site-text-secondary)]">
                            <strong className="text-[var(--site-accent-mint)]">Awareness:</strong>{' '}
                            {perm.awareness}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Zero-Spying Guarantee Line */}
                  <div className="border-t border-[var(--site-divider)] pt-3 text-[11px] leading-relaxed text-[var(--site-text-secondary)]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--site-accent-mint)]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Never requested:</span>
                    </span>{' '}
                    {NEVER_ACCESSED.join(' · ')}. We never sell your data — not now, not ever.
                  </div>
                </div>
              )}

              {activeTab === 'files' && (
                <div className="divide-y divide-[var(--site-divider)] rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-4">
                  {displayEntries.map((entry) => (
                    <div
                      key={entry.name}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-mono font-semibold text-[var(--site-text)]">
                          {entry.name}
                        </span>
                        <p className="text-[11px] text-[var(--site-text-secondary)]">
                          {entry.detail}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--site-accent-soft)] tabular-nums">
                        {entry.size}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <AnimatePresence>
            {showGuide && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 space-y-5 border-t border-[var(--site-divider)] pt-6"
              >
                <div className="grid grid-cols-1 divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] md:grid-cols-3 md:divide-x md:divide-y-0">
                  {INSTALL_STEPS.map((item) => (
                    <div key={item.step} className="p-4">
                      <span className="font-mono text-xs font-semibold text-[var(--site-accent-soft)] tabular-nums">
                        {item.step}
                      </span>
                      <h3 className="mt-1.5 font-display text-sm font-semibold text-[var(--site-text)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Animated Clean Build, Offline-Except-Rooms, Restricted Access & Support Panel */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] md:grid-cols-3 md:divide-x md:divide-y-0"
                >
                  <div className="flex items-start gap-2.5 p-4 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-mint)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--site-text)]">
                        Never contains a virus
                      </p>
                      <p className="mt-1">
                        Clean build of <code className="text-[var(--site-code-text)]">{displayPackageName}</code>{' '}
                        with zero ads, malware, or hidden trackers.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-4 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                    <WifiOff
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--site-text)]">
                        Offline except in Rooms
                      </p>
                      <p className="mt-1">
                        Never runs online in the background — stays 100% offline except when you
                        actively join a Focus Room.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-4 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                    <Lock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-warn)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--site-text)]">
                        Allow restricted settings
                      </p>
                      <p className="mt-1">
                        Grant restricted access in Android App info (&lsquo;&#8942;&rsquo; menu &rarr;
                        Allow restricted settings) so focus blocking works smoothly.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="flex flex-col justify-between gap-3 border-t border-[var(--site-divider)] pt-4 text-xs leading-relaxed text-[var(--site-text-secondary)] sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display font-semibold text-[var(--site-text)]">
                      Verify SHA-256 before installing on Android
                    </p>
                    <p className="mt-1">
                      After downloading{' '}
                      <code className="text-[var(--site-code-text)]">{displayApkName}</code>, inspect
                      its SHA-256 hash using Android&apos;s Termux (
                      <code className="text-[var(--site-code-text)]">
                        sha256sum {displayApkName}
                      </code>
                      ), Windows (
                      <code className="text-[var(--site-code-text)]">
                        certutil -hashfile {displayApkName} SHA256
                      </code>
                      ), or macOS (
                      <code className="text-[var(--site-code-text)]">
                        shasum -a 256 {displayApkName}
                      </code>
                      ) and confirm it matches the checksum published above before tapping Install.
                    </p>
                  </div>

                  <a
                    href="mailto:msvignesh5193@gmail.com?subject=Evolve%20APK%20Support"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3.5 py-2 font-mono text-[11px] font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] sm:self-auto"
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-[var(--site-accent-soft)]"
                      aria-hidden="true"
                    />
                    <span>msvignesh5193@gmail.com</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="mt-4 max-w-[920px] text-xs leading-relaxed text-[var(--site-text-muted)]">
          Important: Evolve and any downloadable APK build are provided &ldquo;AS IS&rdquo;
          without warranties of any kind. The APK referenced here is a testing/debug build;
          sideloading is at your own discretion and risk. Evolve is a personal focus tool, cannot
          permanently lock your phone, and must not be relied upon for safety or emergency
          situations.
        </p>
      </div>

      <InstallWarningModal
        isOpen={warningModalOpen}
        onClose={() => setWarningModalOpen(false)}
        onContinueDownload={handleContinueFromModal}
        onWhyClick={handleWhyFromModal}
        onSkipPreferenceChange={setSkipInstallWarning}
      />
    </section>
  );
}
