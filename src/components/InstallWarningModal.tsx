import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Download,
  HelpCircle,
  Info,
  Lock,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  WifiOff,
  X,
} from 'lucide-react';

export const SKIP_INSTALL_WARNING_KEY = 'evolve_skip_install_warning_v1';

export function readSkipInstallWarning(): boolean {
  try {
    return window.localStorage.getItem(SKIP_INSTALL_WARNING_KEY) === 'true';
  } catch {
    return false;
  }
}

export function writeSkipInstallWarning(skip: boolean): void {
  try {
    if (skip) {
      window.localStorage.setItem(SKIP_INSTALL_WARNING_KEY, 'true');
    } else {
      window.localStorage.removeItem(SKIP_INSTALL_WARNING_KEY);
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

interface InstallWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinueDownload: () => void;
  onWhyClick: () => void;
  onSkipPreferenceChange?: (skip: boolean) => void;
}

const INSTALL_STEPS = [
  {
    number: '1',
    text: 'Tap "More details" on the warning.',
    icon: Info,
  },
  {
    number: '2',
    text: 'Tap "Install anyway" (or "Install without scanning").',
    icon: CheckCircle2,
  },
  {
    number: '3',
    text: 'Open Evolve and follow the permission setup.',
    icon: SlidersHorizontal,
  },
] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function InstallWarningModal({
  isOpen,
  onClose,
  onContinueDownload,
  onWhyClick,
  onSkipPreferenceChange,
}: InstallWarningModalProps) {
  const [dontShowAgain, setDontShowAgain] = useState<boolean>(() => readSkipInstallWarning());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const restoreFocusOnCloseRef = useRef(true);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    restoreFocusOnCloseRef.current = true;
    setDontShowAgain(readSkipInstallWarning());
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!dialogRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      document.body.style.overflow = prevOverflow;
      if (restoreFocusOnCloseRef.current && previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  const handleToggleDontShow = (checked: boolean) => {
    setDontShowAgain(checked);
    writeSkipInstallWarning(checked);
    onSkipPreferenceChange?.(checked);
  };

  const handleContinue = () => {
    writeSkipInstallWarning(dontShowAgain);
    onSkipPreferenceChange?.(dontShowAgain);
    onContinueDownload();
  };

  const handleWhy = () => {
    restoreFocusOnCloseRef.current = false;
    onWhyClick();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-warning-title"
            aria-describedby="install-warning-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="site-modal-bg flex max-h-[90dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-2xl border border-[var(--site-control-border)] text-[var(--site-text)] shadow-2xl sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--site-divider)] px-5 py-4 sm:px-6">
              <div>
                <h2
                  id="install-warning-title"
                  className="font-display text-lg font-bold tracking-tight text-[var(--site-text)] sm:text-xl"
                >
                  Heads up before you install
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close install notice"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] text-[var(--site-text-secondary)] transition-colors hover:bg-[var(--site-control-hover)] hover:text-[var(--site-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] touch-manipulation"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
              <p
                id="install-warning-desc"
                className="text-sm leading-relaxed text-[var(--site-text-secondary)]"
              >
                Android may show a Play Protect warning like &lsquo;App blocked to protect your
                device&rsquo;. This is normal for new apps installed outside the Play Store. Evolve
                is not on Google Play yet, so Google hasn&apos;t built up a reputation record for
                it.
              </p>

              {/* 3 Numbered Steps */}
              <ol className="divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)]">
                {INSTALL_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li
                      key={step.number}
                      className="flex items-center gap-3 px-4 py-3 text-xs sm:text-sm"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--site-control-border)] bg-[var(--site-surface-bg)] font-mono text-xs font-semibold text-[var(--site-accent-soft)] tabular-nums">
                        {step.number}
                      </span>
                      <span className="min-w-0 flex-1 font-medium text-[var(--site-text)]">
                        {step.text}
                      </span>
                      <Icon
                        className="h-4 w-4 shrink-0 text-[var(--site-text-muted)]"
                        aria-hidden="true"
                      />
                    </li>
                  );
                })}
              </ol>

              {/* Animated Trust, Restricted Access & Offline Assurance */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-mint)]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed text-[var(--site-text-secondary)]">
                    <strong className="font-semibold text-[var(--site-text)]">
                      Never contains a virus:
                    </strong>{' '}
                    Clean standalone APK (
                    <code className="font-mono text-[11px] text-[var(--site-code-text)]">
                      com.phantomstrange.evolve
                    </code>
                    ) with zero ads or hidden payloads.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs"
                >
                  <WifiOff
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed text-[var(--site-text-secondary)]">
                    <strong className="font-semibold text-[var(--site-text)]">
                      Offline except in Rooms:
                    </strong>{' '}
                    Evolve never runs online in the background — it stays completely offline on your
                    phone except when you join a Focus Room.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-2.5 px-3.5 py-2.5 text-xs"
                >
                  <Lock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-warn)]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed text-[var(--site-text-secondary)]">
                    <strong className="font-semibold text-[var(--site-text)]">
                      Allow restricted access:
                    </strong>{' '}
                    On Android 13+, open{' '}
                    <span className="font-medium text-[var(--site-text)]">
                      Settings &rarr; Apps &rarr; Evolve &rarr; &#8942; (top-right) &rarr; Allow
                      restricted settings
                    </span>{' '}
                    so Usage &amp; Accessibility toggles unlock cleanly.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                >
                  <span className="flex items-center gap-2 text-[var(--site-text-muted)]">
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Support:</span>
                  </span>
                  <a
                    href="mailto:phantomstrange5193@gmail.com?subject=Evolve%20APK%20Support"
                    className="allow-select font-mono text-[11px] font-medium underline underline-offset-4 hover:opacity-80"
                    style={{ color: 'var(--site-accent-soft)' }}
                  >
                    phantomstrange5193@gmail.com
                  </a>
                </motion.div>
              </motion.div>

              <p className="text-xs leading-relaxed text-[var(--site-text-muted)]">
                Please don&apos;t turn Play Protect off permanently. You only need to continue past
                the warning for this one install.
              </p>

              {/* Don't show again checkbox */}
              <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] px-3.5 py-2 text-xs text-[var(--site-text-secondary)] transition-colors hover:border-[var(--site-control-border)] hover:text-[var(--site-text)]">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => handleToggleDontShow(e.target.checked)}
                  className="h-4 w-4 shrink-0 rounded border-[var(--site-control-border)] accent-[var(--site-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)]"
                />
                <span className="select-none font-medium">Don&apos;t show again</span>
              </label>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-[var(--site-divider)] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={handleWhy}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] touch-manipulation"
              >
                <HelpCircle
                  className="h-4 w-4 text-[var(--site-text-secondary)]"
                  aria-hidden="true"
                />
                <span>Why does this happen?</span>
              </button>

              <button
                type="button"
                onClick={handleContinue}
                className="site-primary-btn inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-semibold transition-all hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] touch-manipulation"
              >
                <span>Continue to download</span>
                <Download className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
