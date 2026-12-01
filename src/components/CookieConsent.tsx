import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie, SlidersHorizontal, X } from 'lucide-react';

interface CookieConsentProps {
  showBanner: boolean;
  isModalOpen: boolean;
  uiPreferencesEnabled: boolean;
  onAcceptOptional: () => void;
  onEssentialOnly: () => void;
  onSavePreferences: (uiPreferences: boolean) => void;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onOpenCookiePolicy: () => void;
}

export function CookieConsent({
  showBanner,
  isModalOpen,
  uiPreferencesEnabled,
  onAcceptOptional,
  onEssentialOnly,
  onSavePreferences,
  onOpenModal,
  onCloseModal,
  onOpenCookiePolicy,
}: CookieConsentProps) {
  const [draftUiPrefs, setDraftUiPrefs] = useState(uiPreferencesEnabled);

  useEffect(() => {
    setDraftUiPrefs(uiPreferencesEnabled);
  }, [uiPreferencesEnabled, isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, onCloseModal]);

  return (
    <>
      {/* Non-blocking Compact Cookie & Local Storage Notice */}
      <AnimatePresence>
        {showBanner && !isModalOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Cookie and local storage notice"
            className="glass-surface fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-2xl p-4 shadow-xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[410px]"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--site-divider)] bg-[var(--site-well-bg)] text-[var(--site-text-secondary)]">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-xs font-bold text-[var(--site-text)] sm:text-sm">
                  Cookies &amp; local storage
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--site-text-secondary)] sm:text-xs">
                  Zero ads and zero analytics cookies. Allow optional local storage to remember your demo theme, or keep essential only.{' '}
                  <button
                    type="button"
                    onClick={onOpenCookiePolicy}
                    className="font-medium underline-offset-2 hover:underline touch-manipulation"
                    style={{ color: 'var(--site-accent-soft)' }}
                  >
                    Cookie Policy
                  </button>
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3.5 py-2 text-xs font-medium text-[var(--site-text-secondary)] transition-colors hover:bg-[var(--site-control-hover)] hover:text-[var(--site-text)] touch-manipulation"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Manage</span>
              </button>
              <button
                type="button"
                onClick={onEssentialOnly}
                className="min-h-[38px] whitespace-nowrap rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] touch-manipulation"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={onAcceptOptional}
                className="site-primary-btn min-h-[38px] whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-all hover:brightness-110 touch-manipulation"
              >
                Save preferences
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Granular Cookie Preferences Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Cookie and storage preferences"
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onClick={onCloseModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="site-modal-bg flex max-h-[88dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-t-2xl border border-[var(--site-control-border)] text-[var(--site-text)] shadow-2xl sm:rounded-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--site-divider)] px-5 py-4 sm:px-6">
                <div>
                  <h2 className="font-display text-lg font-bold tracking-tight text-[var(--site-text)]">
                    Cookie &amp; Storage Preferences
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--site-text-secondary)]">
                    We never sell your data. Not now, not ever. Control optional local preferences below.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close cookie preferences"
                  onClick={onCloseModal}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] text-[var(--site-text-secondary)] transition-colors hover:bg-[var(--site-control-hover)] hover:text-[var(--site-text)] touch-manipulation"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 divide-y divide-[var(--site-divider)] overflow-y-auto px-5 py-2 sm:px-6">
                {/* 1. Strictly Necessary */}
                <div className="py-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-[var(--site-text)]">
                      Strictly necessary storage
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--site-accent-mint)]">
                      Always active
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                    Stores your cookie choice (<code className="text-[var(--site-code-text)]">focusos_cookie_prefs_v1</code>) in your browser so you are not asked again on every visit.
                  </p>
                </div>

                {/* 2. Optional UI & Demo Preferences */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftUiPrefs}
                  onClick={() => setDraftUiPrefs((prev) => !prev)}
                  className="flex w-full items-start justify-between gap-4 py-4 text-left transition-colors touch-manipulation"
                >
                  <div>
                    <span className="block font-display text-sm font-semibold text-[var(--site-text)]">
                      Demo theme &amp; UI preferences
                    </span>
                    <span className="mt-1.5 block text-xs leading-relaxed text-[var(--site-text-secondary)]">
                      Remembers your selected theme, glass effect, vibrant colour, quotes, and stricter mode locally (<code className="text-[var(--site-code-text)]">focusos_demo_ui_v1</code>). Turning this off deletes saved demo preferences immediately.
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-lg p-0.5 transition-colors ${
                      draftUiPrefs ? 'bg-[var(--site-accent-mint)]' : 'bg-[var(--site-control-border)]'
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-[6px] bg-white shadow transition-transform ${
                        draftUiPrefs ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </span>
                </button>

                {/* 3. Analytics & Advertising (Always Off) */}
                <div className="py-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-[var(--site-text)]">
                      Advertising &amp; analytics cookies
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--site-text-muted)]">
                      Always off
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--site-text-secondary)]">
                    Evolve loads zero ad networks, zero cross-site trackers, and zero behavioural analytics cookies.
                  </p>
                </div>

                <div className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      onCloseModal();
                      onOpenCookiePolicy();
                    }}
                    className="text-xs font-medium underline-offset-2 hover:underline touch-manipulation"
                    style={{ color: 'var(--site-accent-soft)' }}
                  >
                    Read full Cookie Policy
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--site-divider)] px-5 py-3.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => onSavePreferences(false)}
                  className="min-h-[42px] whitespace-nowrap rounded-lg border border-[var(--site-control-border)] bg-[var(--site-control-bg)] px-4 py-2 text-xs font-semibold text-[var(--site-text-secondary)] transition-colors hover:bg-[var(--site-control-hover)] hover:text-[var(--site-text)] touch-manipulation"
                >
                  Essential only
                </button>
                <button
                  type="button"
                  onClick={() => onSavePreferences(draftUiPrefs)}
                  className="site-primary-btn min-h-[42px] whitespace-nowrap rounded-lg px-5 py-2 text-xs font-semibold transition-all hover:brightness-110 touch-manipulation"
                >
                  Save choices
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
