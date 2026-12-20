import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';

const WARNING_FAQS = [
  {
    question: 'Is Evolve safe?',
    answer:
      'Evolve never contains a virus or malware, has no ads, and does not track you or read your messages, passwords, or files. It never runs online except when you choose to join a Focus Room. Because it is shared directly outside Google Play, check the SHA-256 checksum above and confirm the package name is com.phantomstrange.evolve before installing.',
  },
  {
    question: 'Will it be on the Play Store?',
    answer:
      'Yes, a Google Play release is planned once early testing wraps up and Play Store review requirements are complete. Sharing the APK here first lets students and testers try updates sooner.',
  },
  {
    question: 'How do I remove the permissions later?',
    answer:
      'You can turn off any permission at any time without deleting Evolve. Open Android Settings -> Apps -> Evolve -> Permissions, open Settings -> Accessibility to switch off the optional guard service, or go to Settings -> Apps -> Special app access to turn off Usage access and Display over other apps.',
  },
];

export function WhyWarningSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="why-warning"
      tabIndex={-1}
      className="scroll-mt-16 border-t border-[var(--site-divider)] py-12 outline-none sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 max-w-[680px] sm:mb-10"
        >
          <p className="mb-2.5 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
            Install guide · Play Protect
          </p>
          <h2 className="text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--site-text)]">
            Why does Android show a warning?
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:text-base">
            Seeing a warning when installing an app outside Google Play can feel unsettling. Here is
            what triggers it, what Evolve actually checks on your phone, and how to stay safe.
          </p>
        </motion.div>

        {/* Sub-headings grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 1. Why it happens */}
          <article className="glass-surface rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
              Why it happens
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              Evolve is a new app distributed outside Google Play. Play Protect scans every new app,
              and apps it hasn&apos;t seen before can get flagged until enough people have installed
              them.
            </p>
          </article>

          {/* 2. Why Evolve asks for special permissions */}
          <article className="glass-surface rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
              Why Evolve asks for special permissions
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              Evolve is a study-focus app. To block distracting apps, run the Reel Limiter, and
              enforce daily App Timers (unlockable only with Emergency Passes), it uses
              Android&apos;s Accessibility service and Usage access. Android treats these
              permissions as sensitive and locks them behind &ldquo;Restricted settings&rdquo; on
              APK installs — open{' '}
              <strong className="font-medium text-[var(--site-text)]">
                App info &rarr; &#8942; &rarr; Allow restricted settings
              </strong>{' '}
              to grant access cleanly.
            </p>
          </article>

          {/* 3. What Evolve does and doesn't do */}
          <article className="glass-surface rounded-2xl p-6 md:col-span-2">
            <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
              What Evolve does and doesn&apos;t do
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              Evolve never contains a virus, only checks which app is in the foreground during a
              focus session, and never reads your messages, passwords, or screen content. It never
              runs online except when you actively join a Focus Room.
            </p>

            <div className="mt-5 grid grid-cols-1 divide-y divide-[var(--site-divider)] overflow-hidden rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-4 sm:p-5">
                <p className="font-mono text-xs font-semibold text-[var(--site-accent-mint)]">
                  What Evolve reads on your device
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--site-text-secondary)] sm:text-sm">
                  <li className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-mint)]"
                      aria-hidden="true"
                    />
                    <span>Checks which app is in the foreground while your timer is running.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-mint)]"
                      aria-hidden="true"
                    />
                    <span>
                      Reads your installed app names and icons so you can pick your allowlist.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-mint)]"
                      aria-hidden="true"
                    />
                    <span>
                      Saves your focus history, study plan, and theme choices locally on your phone.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-4 sm:p-5">
                <p className="font-mono text-xs font-semibold text-[var(--site-text)]">
                  What Evolve never touches
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--site-text-secondary)] sm:text-sm">
                  <li className="flex items-start gap-2">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-text-muted)]"
                      aria-hidden="true"
                    />
                    <span>Does not read your messages, emails, passwords, or screen content.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-text-muted)]"
                      aria-hidden="true"
                    />
                    <span>Never asks for Location, Contacts, Camera, Microphone, or Photos.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-text-muted)]"
                      aria-hidden="true"
                    />
                    <span>
                      Evolve never contains a virus and never runs online except when you join a
                      Focus Room — no ads and no trackers.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </article>

          {/* 4. How to install safely */}
          <article className="glass-surface rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
              How to install safely
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
                <span>Download Evolve only from this official download page.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
                <span>
                  Check that the app name is <strong className="text-[var(--site-text)]">Evolve</strong>{' '}
                  and the package name is{' '}
                  <code className="allow-select font-mono text-xs font-semibold text-[var(--site-code-text)]">
                    com.phantomstrange.evolve
                  </code>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--site-accent-soft)]"
                  aria-hidden="true"
                />
                <span>
                  Uninstall any older test build first before installing a new APK so there are no
                  signature conflicts.
                </span>
              </li>
            </ul>
          </article>

          {/* 5. Still stuck? */}
          <article className="glass-surface rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold text-[var(--site-text)]">
              Still stuck?
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              <li>
                <strong className="font-semibold text-[var(--site-text)]">
                  Xiaomi / POCO / Redmi phones:
                </strong>{' '}
                Allow &ldquo;Install via USB&rdquo; in Developer Options and turn off the extra
                MIUI / HyperOS security-scan prompt during install so the installer doesn&apos;t
                loop.
              </li>
              <li>
                <strong className="font-semibold text-[var(--site-text)]">
                  Missing &ldquo;Install anyway&rdquo;:
                </strong>{' '}
                Tap &ldquo;More details&rdquo; on the Play Protect popup first — the option is tucked
                under that line.
              </li>
              <li>
                <strong className="font-semibold text-[var(--site-text)]">Need a hand?</strong>{' '}
                Check the{' '}
                <a
                  href="#permissions"
                  className="font-medium underline underline-offset-4 hover:opacity-80"
                  style={{ color: 'var(--site-accent-soft)' }}
                >
                  Permissions guide
                </a>
                , email{' '}
                <a
                  href="mailto:msvignesh5193@gmail.com?subject=Evolve%20APK%20Install%20Help"
                  className="font-medium underline underline-offset-4 hover:opacity-80"
                  style={{ color: 'var(--site-accent-soft)' }}
                >
                  msvignesh5193@gmail.com
                </a>
                , or visit{' '}
                <a
                  href="https://msvigneshportfolio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline underline-offset-4 hover:opacity-80"
                  style={{ color: 'var(--site-accent-soft)' }}
                >
                  msvigneshportfolio.vercel.app
                </a>
                .
              </li>
            </ul>
          </article>
        </div>

        {/* Short FAQ Accordions */}
        <div className="mt-8">
          <h3 className="mb-3 font-display text-base font-semibold text-[var(--site-text)] sm:text-lg">
            Common questions about the warning
          </h3>
          <div className="glass-surface max-w-[820px] divide-y divide-[var(--site-divider)] rounded-2xl px-5 sm:px-7">
            {WARNING_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-accent-soft)] sm:gap-6"
                  >
                    <span className="font-display text-sm font-semibold text-[var(--site-text)] sm:text-base">
                      {item.question}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                        isOpen
                          ? 'border-[var(--site-control-border)] bg-[var(--site-control-hover)] text-[var(--site-text)]'
                          : 'border-[var(--site-divider)] bg-[var(--site-control-bg)] text-[var(--site-text-secondary)]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="pr-10 pt-2.5 text-sm leading-relaxed text-[var(--site-text-secondary)] sm:pr-12"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
