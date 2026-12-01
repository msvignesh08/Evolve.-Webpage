import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FocusLogo } from './FocusLogo';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#demo', label: 'Demo' },
  { href: '#how', label: 'How it works' },
  { href: '#permissions', label: 'Permissions' },
  { href: '#download', label: 'Download' },
];

interface NavbarProps {
  onDemoClick: () => void;
}

export function Navbar({ onDemoClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (href === '#demo' && (window.innerWidth < 768 || /android/i.test(navigator.userAgent))) {
      e.preventDefault();
      onDemoClick();
    }
  };

  return (
    <header className="site-nav-shell sticky top-0 z-40 border-b border-[var(--site-divider)] pt-[env(safe-area-inset-top)] backdrop-blur-md transition-colors duration-200">
      <motion.div
        aria-hidden="true"
        className="site-progress-line pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left"
        style={{ scaleX }}
      />

      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-8 px-4 sm:h-[68px] sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          aria-label="Evolve home"
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-[var(--site-text)] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-accent)] sm:text-xl"
        >
          <FocusLogo className="h-7 w-7 sm:h-8 sm:w-8" />
          <span>Evolve.</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[var(--site-text-secondary)] transition-colors duration-150 hover:text-[var(--site-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-accent)]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[var(--site-text)] transition-transform duration-150 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu toggle) */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#download"
            className="site-primary-btn hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--site-accent)] md:inline-flex"
          >
            <span>Get Evolve</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--site-control-border)] bg-[var(--site-control-bg)] text-[var(--site-text)] transition-colors active:scale-95 hover:bg-[var(--site-control-hover)] touch-manipulation md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="site-drawer-shell border-t border-[var(--site-divider)] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex min-h-[48px] items-center justify-between rounded-xl px-3.5 text-base font-medium text-[var(--site-text-secondary)] transition-colors hover:bg-[var(--site-control-hover)] hover:text-[var(--site-text)] touch-manipulation"
                >
                  <span>{link.label}</span>
                  {link.href === '#demo' && (
                    <span className="font-mono text-[11px] text-[var(--site-text-muted)]">
                      1:1 App
                    </span>
                  )}
                </a>
              ))}
              <a
                href="#download"
                onClick={() => setMobileOpen(false)}
                className="site-primary-btn mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-transform active:scale-[0.98] touch-manipulation"
              >
                <span>Download for Android</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
