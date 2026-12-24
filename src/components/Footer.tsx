import { ArrowUp, ExternalLink } from 'lucide-react';
import { FocusLogo } from './FocusLogo';
import { LegalTab } from './LegalModal';
import { SiteThemeSwitcher } from './SiteThemeSwitcher';
import { SiteThemeId } from '../utils/siteThemes';

interface FooterProps {
  onOpenLegal: (tab: LegalTab) => void;
  onNavigatePage: (path: '/privacy' | '/terms') => void;
  onOpenCookiePreferences: () => void;
  onDemoClick: () => void;
  siteTheme: SiteThemeId;
  onChangeSiteTheme: (theme: SiteThemeId) => void;
}

export function Footer({
  onOpenLegal,
  onNavigatePage,
  onOpenCookiePreferences,
  onDemoClick,
  siteTheme,
  onChangeSiteTheme,
}: FooterProps) {
  const year = new Date().getFullYear();

  const handleLegalPageClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: '/privacy' | '/terms',
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePage(path);
  };

  const handleDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768 || /android/i.test(navigator.userAgent)) {
      e.preventDefault();
      onDemoClick();
    }
  };

  return (
    <footer className="border-t border-[var(--site-divider)] pb-20 pt-8 text-xs text-[var(--site-text-muted)] md:pb-10">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-[var(--site-text)]">
            <FocusLogo className="h-7 w-7" />
            <span>
              Evolve<span style={{ color: 'var(--site-accent-soft)' }}>.</span>
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--site-text-secondary)]"
          >
            <a href="#features" className="transition-colors hover:text-[var(--site-text)]">
              Features
            </a>
            <a href="#demo" onClick={handleDemoClick} className="transition-colors hover:text-[var(--site-text)]">
              Demo
            </a>
            <a href="#permissions" className="transition-colors hover:text-[var(--site-text)]">
              Permissions
            </a>
            <a href="#download" className="transition-colors hover:text-[var(--site-text)]">
              Download
            </a>
            <a href="#developer" className="transition-colors hover:text-[var(--site-text)]">
              Developer
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLegalPageClick(e, '/privacy')}
              className="cursor-pointer transition-colors hover:text-[var(--site-text)] touch-manipulation"
            >
              Privacy Policy
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="cursor-pointer transition-colors hover:text-[var(--site-text)] touch-manipulation"
            >
              Cookie Policy
            </button>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="cursor-pointer transition-colors hover:text-[var(--site-text)] touch-manipulation"
            >
              Cookie Preferences
            </button>
            <a
              href="/terms"
              onClick={(e) => handleLegalPageClick(e, '/terms')}
              className="cursor-pointer transition-colors hover:text-[var(--site-text)] touch-manipulation"
            >
              Terms &amp; Conditions
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('licenses')}
              className="cursor-pointer transition-colors hover:text-[var(--site-text)] touch-manipulation"
            >
              Open Source &amp; Fonts
            </button>
          </nav>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--site-text-secondary)] transition-colors hover:text-[var(--site-text)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[var(--site-divider)] pt-5 sm:flex-row sm:items-end">
          <div className="max-w-[760px] space-y-2.5">
            <p className="text-[11px] leading-relaxed text-[var(--site-text-muted)]">
              Evolve. is strictly an independent personal productivity and study-focus tool—it does not provide AI image or media generation and never uses Google APIs for AI NCII (AI-generated Non-Consensual Intimate Imagery) or any content prohibited by the{' '}
              <a
                href="https://developers.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-[var(--site-text)]"
              >
                Google APIs Terms of Service
              </a>
              . Evolve. is provided &ldquo;AS IS&rdquo; without warranty of any kind, express or implied, and is not intended for safety-critical or emergency use. Android and Google Play are trademarks of Google LLC; Pantone is a registered trademark of Pantone LLC (Pantone-inspired theme shades are approximate digital matches); third-party app names shown in the web preview are illustrative examples with no affiliation. Web typography served via Google Fonts under the SIL Open Font License 1.1; open-source libraries licensed under MIT and ISC licenses.
            </p>
            <p className="text-xs leading-relaxed text-[var(--site-text-secondary)]">
              Want a custom or animated website like this? Visit{' '}
              <a
                href="https://msvigneshportfolio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--site-accent-soft)' }}
              >
                <span>msvigneshportfolio.vercel.app</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>{' '}
              to ask the developer to build your own site.
            </p>
          </div>

          <div className="shrink-0 sm:text-right">
            <div className="mb-3 flex flex-wrap items-center gap-2 sm:justify-end">
              <span className="text-[11px] font-medium text-[var(--site-text-muted)]">Site theme:</span>
              <SiteThemeSwitcher
                siteTheme={siteTheme}
                onChangeSiteTheme={onChangeSiteTheme}
                variant="inline"
              />
            </div>
            <p className="text-[11px] text-[var(--site-text-secondary)]">
              © {year} Evolve. We never sell your data. · Support:{' '}
              <a
                href="mailto:msvignesh5193@gmail.com?subject=Evolve%20Support"
                className="allow-select font-medium underline underline-offset-4 hover:text-[var(--site-text)]"
              >
                msvignesh5193@gmail.com
              </a>
            </p>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[11px] text-[var(--site-text-muted)] sm:justify-end">
              <span>Developed by</span>
              <span
                className="font-display text-sm font-semibold tracking-[-0.02em]"
                style={{ color: 'var(--site-accent-soft)' }}
              >
                Phantomstrange
              </span>
              <span aria-hidden="true">·</span>
              <a
                href="https://msvigneshportfolio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--site-text)] underline decoration-[var(--site-control-border)] underline-offset-4 transition-colors hover:decoration-current"
              >
                <span>M S Vignesh</span>
                <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
              </a>
            </p>
            <p className="mt-1 text-[11px] text-[var(--site-text-muted)] sm:text-right">
              Portfolio:{' '}
              <a
                href="https://msvigneshportfolio.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="allow-select font-mono text-[11px] font-medium underline underline-offset-4 transition-colors hover:text-[var(--site-text)]"
                style={{ color: 'var(--site-accent-soft)' }}
              >
                msvigneshportfolio.vercel.app
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
