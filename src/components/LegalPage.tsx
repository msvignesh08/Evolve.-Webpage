import { ArrowLeft, Cookie, ExternalLink, FileText, Mail, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { FocusLogo } from './FocusLogo';
import { SiteThemeSwitcher } from './SiteThemeSwitcher';
import { SiteThemeId } from '../utils/siteThemes';

export type LegalPageRoute = '/privacy' | '/terms';

interface LegalPageProps {
  route: LegalPageRoute;
  siteTheme: SiteThemeId;
  onChangeSiteTheme: (theme: SiteThemeId) => void;
  onNavigate: (path: '/' | '/privacy' | '/terms') => void;
  onOpenCookiePreferences: () => void;
}

const EFFECTIVE_DATE = 'December 24, 2026';

export function LegalPage({
  route,
  siteTheme,
  onChangeSiteTheme,
  onNavigate,
  onOpenCookiePreferences,
}: LegalPageProps) {
  const isPrivacy = route === '/privacy';
  const year = new Date().getFullYear();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: '/' | '/privacy' | '/terms',
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="min-h-screen">
      {/* Top 3-Zone Liquid Glass Navigation */}
      <header className="site-nav-shell sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[var(--site-text)]"
          >
            <FocusLogo className="h-8 w-8" />
            <span>
              Evolve<span style={{ color: 'var(--site-accent-soft)' }}>.</span>
            </span>
          </a>

          <nav
            aria-label="Legal pages"
            className="hidden items-center gap-1 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1 sm:flex"
          >
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              aria-current={isPrivacy ? 'page' : undefined}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                isPrivacy
                  ? 'site-primary-btn'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              <span>Privacy Policy</span>
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              aria-current={!isPrivacy ? 'page' : undefined}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                !isPrivacy
                  ? 'site-primary-btn'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              <span>Terms &amp; Conditions</span>
            </a>
          </nav>

          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="glass-surface inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--site-text)] hover:bg-[var(--site-control-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to home</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[920px] px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          key={route}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Mobile Tab Switcher */}
          <div className="mb-6 grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1 sm:hidden">
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              aria-current={isPrivacy ? 'page' : undefined}
              className={`flex min-h-[40px] items-center justify-center rounded-xl text-xs font-semibold ${
                isPrivacy
                  ? 'site-primary-btn'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              <span>Privacy Policy</span>
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              aria-current={!isPrivacy ? 'page' : undefined}
              className={`flex min-h-[40px] items-center justify-center rounded-xl text-xs font-semibold ${
                !isPrivacy
                  ? 'site-primary-btn'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              <span>Terms &amp; Conditions</span>
            </a>
          </div>

          {/* Page Header */}
          <div className="mb-8">
            <p className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--site-accent-soft)]">
              {isPrivacy ? (
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <FileText className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Evolve. · Effective {EFFECTIVE_DATE}</span>
            </p>
            <h1 className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--site-text)]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h1>
            <p className="mt-3 max-w-[680px] text-[15px] leading-relaxed text-[var(--site-text-secondary)] sm:text-base">
              {isPrivacy
                ? 'How Evolve. protects your privacy, handles optional permissions, and keeps your focus data strictly on your device.'
                : 'The terms governing your use of the Evolve. website, interactive web preview, and Android application.'}
            </p>
          </div>

          {/* Content Body */}
          {isPrivacy ? (
            <div className="allow-select space-y-5 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              <div className="glass-surface-highlight rounded-3xl p-6">
                <p className="font-display text-base font-bold text-[var(--site-text)]">
                  We never sell your data. Not now, not ever.
                </p>
                <p className="mt-1.5 text-sm text-[var(--site-text-secondary)]">
                  Evolve. is built to be privacy-first and offline-first: no ads, no third-party
                  analytics trackers, no advertising cookies, and no login required to browse this
                  website or use core focus features on your phone.
                </p>
              </div>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  1. About Evolve. &amp; App Purpose
                </h2>
                <p>
                  Evolve. (package name{' '}
                  <code className="font-mono text-xs text-[var(--site-code-text)]">
                    com.phantomstrange.evolve
                  </code>
                  ) is an independent personal productivity and study-focus application developed by{' '}
                  <strong className="text-[var(--site-text)]">M S Vignesh (Phantomstrange)</strong>.
                  Evolve. helps users stay focused using timed study sessions, Pomodoro presets, a
                  daily Reel Limiter, per-app Timers unlocked only with Emergency Passes, app
                  blocking allowlists, weekly study plans, a 12-week progress dashboard, and optional
                  Focus Rooms.
                </p>
                <p>
                  This website (
                  <a
                    href="https://evolve-buxq.onrender.com"
                    className="underline underline-offset-4 hover:text-[var(--site-text)]"
                  >
                    https://evolve-buxq.onrender.com
                  </a>
                  ) is publicly accessible without requiring any account or sign-in.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  2. Information We Do Not Collect
                </h2>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>We do not sell, rent, or trade personal information to third parties.</li>
                  <li>
                    We do not read your text messages, emails, passwords, photos, contacts, or
                    screen content.
                  </li>
                  <li>We do not include advertising SDKs or behavioral tracking pixels.</li>
                  <li>
                    We do not require account creation or login to view this site or run offline
                    focus sessions.
                  </li>
                </ul>
              </section>

              <section className="glass-surface space-y-3 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  3. On-Device Data &amp; Android Permissions
                </h2>
                <p>
                  Your focus history, study timetable, custom app groups, Reel Limiter caps, App
                  Timers, Emergency Passes, themes, and companion preferences are stored locally on
                  your Android device.
                </p>
                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-4">
                    <p className="font-display text-xs font-bold text-[var(--site-text)]">
                      Usage Access
                    </p>
                    <p className="mt-1 text-xs">
                      Detects which app is in the foreground during focus sessions and enforces
                      daily App Timers locally in memory.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-4">
                    <p className="font-display text-xs font-bold text-[var(--site-text)]">
                      Display Over Other Apps
                    </p>
                    <p className="mt-1 text-xs">
                      Shows the blocking shield overlay when a blocked app or expired App Timer is
                      opened.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-4">
                    <p className="font-display text-xs font-bold text-[var(--site-text)]">
                      Accessibility Service (Optional)
                    </p>
                    <p className="mt-1 text-xs">
                      Powers the Reel Limiter (detecting short-form scrolling), anti-bypass guards
                      in Stricter Mode, and Uninstall Protection. Never reads chats or passwords.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-4">
                    <p className="font-display text-xs font-bold text-[var(--site-text)]">
                      Notifications, Alarms &amp; Battery
                    </p>
                    <p className="mt-1 text-xs">
                      Keeps active session timers alive, triggers scheduled Study Plan blocks, and
                      prevents OEM background kills.
                    </p>
                  </div>
                </div>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  4. Focus Rooms &amp; Network Usage
                </h2>
                <p>
                  Core Evolve. features operate offline. Network access is only used when you
                  actively choose to create or join a Focus Room (using a 6-digit code or QR link)
                  or redeem a developer gift code. Only the room code and optional active session
                  status are relayed while the room is active. Hosting providers (such as Render)
                  may process standard technical server logs (such as IP addresses and timestamps)
                  for security and reliability.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  5. Google API Services &amp; Limited Use
                </h2>
                <p>
                  If you choose to sign in with Google or connect any optional Google service in
                  connection with Evolve., we request only the minimum basic information needed to
                  authenticate or perform the feature you explicitly choose. Evolve.&apos;s use and
                  transfer to any other app of information received from Google APIs will adhere to
                  the{' '}
                  <a
                    href="https://developers.google.com/terms/api-services-user-data-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--site-text)]"
                    style={{ color: 'var(--site-accent-soft)' }}
                  >
                    <span>Google API Services User Data Policy</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  , including the Limited Use requirements. We never use Google user data for
                  advertising or sell it to third parties. Evolve. is strictly a personal
                  productivity and study-focus application—it does not perform AI image or media
                  generation and never uses Google APIs for AI NCII (AI-generated Non-Consensual
                  Intimate Imagery) or any content prohibited by the{' '}
                  <a
                    href="https://developers.google.com/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--site-text)]"
                    style={{ color: 'var(--site-accent-soft)' }}
                  >
                    <span>Google APIs Terms of Service</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  .
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  6. Website Storage &amp; Third-Party Services
                </h2>
                <p>
                  This website uses zero advertising or cross-site tracking cookies. It stores only
                  minimal local browser keys:{' '}
                  <code className="font-mono text-xs text-[var(--site-code-text)]">
                    focusos_cookie_prefs_v1
                  </code>{' '}
                  (to remember your storage preference) and, only if you opt in,{' '}
                  <code className="font-mono text-xs text-[var(--site-code-text)]">
                    focusos_demo_ui_v1
                  </code>{' '}
                  (to remember your interactive demo theme).
                </p>
                <p>
                  Web fonts (Inter and JetBrains Mono) are served from Google Fonts (
                  <code className="font-mono text-xs text-[var(--site-code-text)]">
                    fonts.googleapis.com
                  </code>{' '}
                  and{' '}
                  <code className="font-mono text-xs text-[var(--site-code-text)]">
                    fonts.gstatic.com
                  </code>
                  ), which receives standard HTTP metadata subject to Google&apos;s Privacy Policy.
                </p>
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="glass-surface mt-1 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--site-text)] hover:bg-[var(--site-control-hover)]"
                >
                  <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Manage cookie &amp; storage preferences</span>
                </button>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  7. Data Retention, Deletion &amp; Revoking Access
                </h2>
                <p>
                  Because your data is stored locally on your device, you remain in full control.
                  You can revoke any Android permission anytime under{' '}
                  <strong className="text-[var(--site-text)]">
                    Settings &rarr; Apps &rarr; Evolve.
                  </strong>{' '}
                  or clear all local app data by uninstalling the app. If you have connected a
                  Google account, you may revoke Evolve.&apos;s access at any time from your Google
                  Account security settings. For any data deletion inquiry, email us using the
                  contact address below.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  8. Contact &amp; Updates
                </h2>
                <p>
                  We may update this Privacy Policy as Evolve. adds new features or prepares for
                  Google Play distribution. Any updates will be posted on this page with an updated
                  effective date.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="mailto:msvignesh5193@gmail.com?subject=Evolve.%20Privacy%20Inquiry"
                    className="site-primary-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>msvignesh5193@gmail.com</span>
                  </a>
                  <a
                    href="https://msvigneshportfolio.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--site-text)] hover:bg-[var(--site-control-hover)]"
                  >
                    <span>Developer Portfolio</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </section>
            </div>
          ) : (
            <div className="allow-select space-y-5 text-sm leading-relaxed text-[var(--site-text-secondary)]">
              <div className="glass-surface-highlight rounded-3xl p-6">
                <p className="font-display text-base font-bold text-[var(--site-text)]">
                  Simple, honest terms for using Evolve.
                </p>
                <p className="mt-1.5 text-sm text-[var(--site-text-secondary)]">
                  By accessing this website, using the interactive web preview, or installing the
                  Evolve. Android APK, you agree to these Terms &amp; Conditions.
                </p>
              </div>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  1. Personal Productivity Tool — No Guarantee
                </h2>
                <p>
                  Evolve. is an independent personal productivity and study aid designed for
                  voluntary self-management—including timed focus sessions, a Reel Limiter, per-app
                  Timers unlocked via Emergency Passes, and scheduled Study Plans. It cannot
                  permanently lock your phone. Android OS updates, manufacturer task killers, Safe
                  Mode, device restarts, or system settings may interrupt active blocks. Do not rely
                  on Evolve. for safety-critical, medical, financial, or emergency purposes.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  2. Interactive Web Demo Simulation
                </h2>
                <p>
                  The interactive phone simulator on this website is a visual, client-side UI
                  preview only. It does not access, monitor, or block any applications on your
                  device, and statistics shown inside the demo are illustrative examples.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  3. Software &amp; APK Provided &ldquo;As Is&rdquo;
                </h2>
                <p>
                  This website and any downloadable APK build (including testing/debug releases of{' '}
                  <code className="font-mono text-xs text-[var(--site-code-text)]">
                    com.phantomstrange.evolve
                  </code>
                  ) are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis
                  without warranties of any kind, whether express, implied, or statutory, including
                  implied warranties of merchantability, fitness for a particular purpose, accuracy,
                  or non-infringement. Always download Evolve. only from this official site and
                  verify its SHA-256 checksum before installing. Sideloading APK files is at your
                  own discretion and risk.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  4. Reel Limiter, App Timers &amp; Emergency Passes
                </h2>
                <p>
                  When you configure a daily Reel Limiter cap or per-app Timer in Evolve., the app
                  is blocked once the limit is reached and can be unlocked early only by spending an
                  Emergency Pass earned through focus sessions (or by revoking permissions /
                  changing settings in Android). You are responsible for ensuring essential phone,
                  messaging, and emergency apps remain accessible in your allowlist.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  5. Acceptable Use &amp; Focus Rooms
                </h2>
                <p>
                  You agree not to misuse this website, reverse-engineer or tamper with server
                  endpoints, or use Focus Rooms to harass, spam, or share unlawful content. Focus
                  Rooms are optional and connect using a room join code or QR link; you are
                  responsible for the room codes and optional display names you choose to share.
                </p>
                <p>
                  <strong className="text-[var(--site-text)]">
                    Google APIs Terms of Service &amp; Prohibited Content:
                  </strong>{' '}
                  Evolve. is strictly a personal productivity and study-focus tool and does not
                  provide AI image or media generation features. Any use related to AI NCII
                  (AI-generated Non-Consensual Intimate Imagery) or any violation of the{' '}
                  <a
                    href="https://developers.google.com/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--site-text)]"
                    style={{ color: 'var(--site-accent-soft)' }}
                  >
                    <span>Google APIs Terms of Service</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>{' '}
                  is strictly prohibited.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  6. Limitation of Liability
                </h2>
                <p>
                  To the maximum extent permitted by applicable law, M S Vignesh (Phantomstrange)
                  and contributors shall not be liable for any direct, indirect, incidental,
                  special, consequential, or punitive damages—including missed calls, missed
                  notifications, lost messages, academic or work delays, data loss, or device
                  interruptions—arising from your use of or inability to use Evolve. or this
                  website.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  7. Intellectual Property &amp; Third-Party Trademarks
                </h2>
                <p>
                  The Evolve. name, logo, original UI designs, and website content belong to M S
                  Vignesh (Phantomstrange). Android and Google Play are trademarks of Google LLC.
                  iOS is a registered trademark of Cisco Technology, Inc. Pantone is a registered
                  trademark of Pantone LLC. Any third-party app names referenced inside the
                  illustrative demo or allowlist (such as Instagram, YouTube, Calendar, or Chrome)
                  remain the property of their respective trademark owners and imply no affiliation
                  or endorsement.
                </p>
              </section>

              <section className="glass-surface space-y-2.5 rounded-3xl p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-[var(--site-text)]">
                  8. Changes &amp; Contact
                </h2>
                <p>
                  We may revise these Terms &amp; Conditions from time to time. Continued use of
                  Evolve. or this website after updates are posted constitutes acceptance of the
                  revised terms. Questions may be sent to:
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="mailto:msvignesh5193@gmail.com?subject=Evolve.%20Terms%20Question"
                    className="site-primary-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>msvignesh5193@gmail.com</span>
                  </a>
                  <a
                    href="/privacy"
                    onClick={(e) => handleLinkClick(e, '/privacy')}
                    className="glass-surface inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--site-text)] hover:bg-[var(--site-control-hover)]"
                  >
                    <span>Read Privacy Policy</span>
                  </a>
                </div>
              </section>
            </div>
          )}
        </motion.div>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-[var(--site-divider)] py-8 text-xs text-[var(--site-text-muted)]">
        <div className="mx-auto flex max-w-[920px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--site-text-secondary)]">
            <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="hover:text-[var(--site-text)]">
              Home
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, '/privacy')}
              className="hover:text-[var(--site-text)]"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, '/terms')}
              className="hover:text-[var(--site-text)]"
            >
              Terms &amp; Conditions
            </a>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="hover:text-[var(--site-text)]"
            >
              Cookie Preferences
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SiteThemeSwitcher
              siteTheme={siteTheme}
              onChangeSiteTheme={onChangeSiteTheme}
              variant="inline"
            />
            <span>© {year} Evolve.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
