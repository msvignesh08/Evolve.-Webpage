/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesBento } from './components/FeaturesBento';
import { InteractiveDemoSection } from './components/InteractiveDemoSection';
import { HowItWorks } from './components/HowItWorks';
import { ProgressSection } from './components/ProgressSection';
import { FocusShieldShowcase } from './components/FocusShieldShowcase';
import { PermissionsSection } from './components/PermissionsSection';
import { DownloadSection } from './components/DownloadSection';
import { WhyWarningSection } from './components/WhyWarningSection';
import { UpcomingReleaseSection } from './components/UpcomingReleaseSection';
import { FaqSection } from './components/FaqSection';
import { DeveloperStudioSection } from './components/DeveloperStudioSection';
import { Footer } from './components/Footer';
import { MobileInstallBar } from './components/MobileInstallBar';
import { FullScreenDemoPage } from './components/FullScreenDemoPage';
import { LegalModal, LegalTab } from './components/LegalModal';
import { LegalPage } from './components/LegalPage';
import { CookieConsent } from './components/CookieConsent';
import {
  BuddyId,
  BuddyStyleId,
  DemoTab,
  DialStyleId,
  ThemeId,
  VoicePackId,
  isValidBuddyId,
  isValidBuddyStyleId,
  isValidVoicePackId,
} from './components/focusDemoTypes';
import {
  CookiePreferences,
  hasStoredCookieConsentSync,
  readCookieConsentAsync,
  readDemoUiPrefsAsync,
  writeCookieConsentAsync,
  writeDemoUiPrefsAsync,
} from './utils/cookieConsent';
import {
  DEFAULT_SITE_THEME,
  SiteThemeId,
  getSiteThemeMeta,
  isValidSiteThemeId,
} from './utils/siteThemes';
import { ApkInfoResponse } from './utils/apkInfo';

type PageRoute = '/' | '/privacy' | '/terms';

function resolvePageRoute(pathname: string): PageRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/privacy' || clean === '/privacy-policy' || clean === '/privacy.html') {
    return '/privacy';
  }
  if (
    clean === '/terms' ||
    clean === '/terms-and-conditions' ||
    clean === '/terms-of-service' ||
    clean === '/terms.html'
  ) {
    return '/terms';
  }
  return '/';
}

export default function App() {
  // Dedicated standalone routes for '/', '/privacy', and '/terms'
  const [pageRoute, setPageRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? resolvePageRoute(window.location.pathname) : '/',
  );

  // Website Theme ('signature' | 'dark' | 'phantom' | 'emerald')
  const [siteTheme, setSiteTheme] = useState<SiteThemeId>(DEFAULT_SITE_THEME);

  // Shared FocusOS Simulator State (persists seamlessly between inline and 1:1 full-screen page)
  const [activeTab, setActiveTab] = useState<DemoTab>('home');
  const [themeId, setThemeId] = useState<ThemeId>('ios-blue');
  const [dialStyle, setDialStyle] = useState<DialStyleId>('classic-clock');
  const [buddyId, setBuddyId] = useState<BuddyId>('cat');
  const [buddyStyle, setBuddyStyle] = useState<BuddyStyleId>('3d');
  const [voicePackId, setVoicePackId] = useState<VoicePackId>('calm-coach');
  const [glassEffect, setGlassEffect] = useState<boolean>(true);
  const [vibrantColour, setVibrantColour] = useState<boolean>(true);
  const [showQuotes, setShowQuotes] = useState<boolean>(true);
  const [stricterMode, setStricterMode] = useState<boolean>(false);
  const [showAllowedAppsScreen, setShowAllowedAppsScreen] = useState(false);
  const [simLegalModal, setSimLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [blockedPopupTrigger, setBlockedPopupTrigger] = useState(0);

  // Separate full-screen Demo Page, Legal Modal & Cookie Consent state
  const [isFullScreenDemo, setIsFullScreenDemo] = useState(false);
  const [siteLegalTab, setSiteLegalTab] = useState<LegalTab | null>(null);
  const [hasPriorConsent, setHasPriorConsent] = useState<boolean>(() =>
    hasStoredCookieConsentSync(),
  );
  const [cookieConsent, setCookieConsent] = useState<CookiePreferences | null>(null);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [prefsHydrated, setPrefsHydrated] = useState(false);
  const [apkInfo, setApkInfo] = useState<ApkInfoResponse | null>(null);

  const showCookieBanner =
    !hasPriorConsent && cookieConsent === null && !isFullScreenDemo;

  // Hydrate encrypted local preferences on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [consent, storedUi] = await Promise.all([
        readCookieConsentAsync(),
        readDemoUiPrefsAsync(),
      ]);
      if (!active) return;
      if (consent) {
        setCookieConsent(consent);
        setHasPriorConsent(true);
      } else {
        setHasPriorConsent(false);
      }
      if (storedUi) {
        if (isValidSiteThemeId(storedUi.siteTheme)) {
          setSiteTheme(storedUi.siteTheme);
        } else if (String(storedUi.siteTheme) === 'phantom') {
          setSiteTheme('signature');
        }
        if (storedUi.themeId) setThemeId(storedUi.themeId);
        if (storedUi.dialStyle) setDialStyle(storedUi.dialStyle);
        if (isValidBuddyId(storedUi.buddyId)) setBuddyId(storedUi.buddyId);
        if (isValidBuddyStyleId(storedUi.buddyStyle)) setBuddyStyle(storedUi.buddyStyle);
        if (isValidVoicePackId(storedUi.voicePackId)) setVoicePackId(storedUi.voicePackId);
        if (typeof storedUi.glassEffect === 'boolean') setGlassEffect(storedUi.glassEffect);
        if (typeof storedUi.vibrantColour === 'boolean') setVibrantColour(storedUi.vibrantColour);
        if (typeof storedUi.showQuotes === 'boolean') setShowQuotes(storedUi.showQuotes);
        if (typeof storedUi.stricterMode === 'boolean') setStricterMode(storedUi.stricterMode);
      }
      setPrefsHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Automatically fetch live APK SHA-256, version, package ID, and entries (refreshes on tab focus)
  useEffect(() => {
    let active = true;

    const loadApkInfo = async () => {
      try {
        const res = await fetch('/api/apk-info', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as ApkInfoResponse;
        if (active && data) {
          setApkInfo(data);
        }
      } catch {
        // Ignore preview fetch errors
      }
    };

    void loadApkInfo();
    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        void loadApkInfo();
      }
    };
    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);

    return () => {
      active = false;
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
    };
  }, []);

  // Apply selected site theme to <html> & mobile browser address bar theme-color
  useEffect(() => {
    document.documentElement.dataset.siteTheme = siteTheme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) {
      meta.content = getSiteThemeMeta(siteTheme).themeColor;
    }
  }, [siteTheme]);

  // Pointer-reactive liquid glass diffraction & caustic hotspot tracking (zero React re-renders)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const selector =
      '.site-primary-btn, .liquid-diffract-btn, a.glass-surface, button.glass-surface, a.glass-surface-highlight, button.glass-surface-highlight, .sim-liquid-chip';
    let rafId = 0;
    let lastEvent: PointerEvent | null = null;

    const updateHotspot = () => {
      rafId = 0;
      const e = lastEvent;
      if (!e || !(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>(selector);
      if (!el || el.classList.contains('sr-only')) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const angle = (Math.atan2(y - rect.height / 2, x - rect.width / 2) * 180) / Math.PI + 90;
      el.style.setProperty('--lg-x', `${x.toFixed(1)}px`);
      el.style.setProperty('--lg-y', `${y.toFixed(1)}px`);
      el.style.setProperty('--lg-angle', `${angle.toFixed(1)}deg`);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateHotspot);
      }
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Client-side anti-copy & casual source-inspection deterrents
  useEffect(() => {
    const isSelectableTarget = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      Boolean(target.closest('.allow-select, input, textarea, select'));

    const onContextMenu = (e: MouseEvent) => {
      if (!isSelectableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onCopyOrCut = (e: ClipboardEvent) => {
      if (!isSelectableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrCmd = e.ctrlKey || e.metaKey;

      if (e.key === 'F12') {
        e.preventDefault();
        return;
      }

      if (ctrlOrCmd && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) {
        e.preventDefault();
        return;
      }

      if (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u')) {
        e.preventDefault();
        return;
      }

      if (ctrlOrCmd && (key === 'u' || key === 's')) {
        e.preventDefault();
        return;
      }

      if (ctrlOrCmd && key === 'c' && !isSelectableTarget(e.target)) {
        const selection = window.getSelection()?.toString() || '';
        if (!selection || !isSelectableTarget(window.getSelection()?.anchorNode?.parentElement ?? null)) {
          e.preventDefault();
        }
      }
    };

    document.addEventListener('contextmenu', onContextMenu, true);
    document.addEventListener('copy', onCopyOrCut, true);
    document.addEventListener('cut', onCopyOrCut, true);
    document.addEventListener('dragstart', onDragStart, true);
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.removeEventListener('contextmenu', onContextMenu, true);
      document.removeEventListener('copy', onCopyOrCut, true);
      document.removeEventListener('cut', onCopyOrCut, true);
      document.removeEventListener('dragstart', onDragStart, true);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, []);

  // Dynamic canonical & OpenGraph URL resolution
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  // Persist optional site & demo UI preferences only when permitted (encrypted via AES-GCM)
  useEffect(() => {
    if (!prefsHydrated || !cookieConsent?.uiPreferences) return;
    void writeDemoUiPrefsAsync({
      siteTheme,
      themeId,
      dialStyle,
      buddyId,
      buddyStyle,
      voicePackId,
      glassEffect,
      vibrantColour,
      showQuotes,
      stricterMode,
    });
  }, [
    prefsHydrated,
    cookieConsent?.uiPreferences,
    siteTheme,
    themeId,
    dialStyle,
    buddyId,
    buddyStyle,
    voicePackId,
    glassEffect,
    vibrantColour,
    showQuotes,
    stricterMode,
  ]);

  const handleSaveCookiePrefs = async (uiPreferences: boolean) => {
    const updated = await writeCookieConsentAsync(uiPreferences);
    setCookieConsent(updated);
    setHasPriorConsent(true);
    setCookieModalOpen(false);
    if (uiPreferences) {
      await writeDemoUiPrefsAsync({
        siteTheme,
        themeId,
        dialStyle,
        buddyId,
        buddyStyle,
        voicePackId,
        glassEffect,
        vibrantColour,
        showQuotes,
        stricterMode,
      });
    }
  };

  const openFullScreenDemo = () => {
    setIsFullScreenDemo(true);
    if (window.location.hash !== '#demo-app') {
      window.history.pushState({ demoApp: true }, '', '#demo-app');
    }
  };

  const closeFullScreenDemo = () => {
    setIsFullScreenDemo(false);
    if (window.location.hash === '#demo-app') {
      window.history.back();
    }
  };

  const jumpToDownloadFromDemo = () => {
    setIsFullScreenDemo(false);
    if (window.location.hash === '#demo-app') {
      window.history.replaceState(null, '', '#download');
    }
    window.setTimeout(() => {
      document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const navigateTo = (target: PageRoute) => {
    setPageRoute(target);
    if (window.location.pathname !== target || window.location.hash) {
      window.history.pushState({ pageRoute: target }, '', target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Sync document.title with active route for clarity & SEO/OAuth consistency
  useEffect(() => {
    if (pageRoute === '/privacy') {
      document.title = 'Privacy Policy — Evolve.';
    } else if (pageRoute === '/terms') {
      document.title = 'Terms & Conditions — Evolve.';
    } else {
      document.title = 'Evolve. — Android Focus Timer, Reel Limiter & App Blocker';
    }
  }, [pageRoute]);

  // Sync with Android hardware/gesture Back button, browser history & initial #demo-app hash
  useEffect(() => {
    const syncFromLocation = () => {
      setPageRoute(resolvePageRoute(window.location.pathname));
      const h = window.location.hash;
      setIsFullScreenDemo(h === '#demo-app');
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Lock background page scroll while modal or separate full-screen demo is open
  useEffect(() => {
    if (isFullScreenDemo || siteLegalTab || cookieModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullScreenDemo, siteLegalTab, cookieModalOpen]);

  const simulatorProps = {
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
    showAllowedAppsScreen,
    setShowAllowedAppsScreen,
    legalModal: simLegalModal,
    setLegalModal: setSimLegalModal,
    blockedPopupTrigger,
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-bg min-h-screen">
        <a
          href="#top"
          className="site-primary-btn sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:outline-none"
        >
          Skip to main content
        </a>

        {pageRoute === '/privacy' || pageRoute === '/terms' ? (
          <LegalPage
            route={pageRoute}
            siteTheme={siteTheme}
            onChangeSiteTheme={setSiteTheme}
            onNavigate={navigateTo}
            onOpenCookiePreferences={() => setCookieModalOpen(true)}
          />
        ) : (
          <>
            <Navbar onDemoClick={openFullScreenDemo} />
            <main id="top">
              <Hero
                onOpenDemo={openFullScreenDemo}
                siteTheme={siteTheme}
                onChangeSiteTheme={setSiteTheme}
              />
              <FeaturesBento />
              <InteractiveDemoSection
                {...simulatorProps}
                siteTheme={siteTheme}
                onChangeSiteTheme={setSiteTheme}
                onOpenFullScreen={openFullScreenDemo}
                onTriggerBlockedPopup={() => setBlockedPopupTrigger((n) => n + 1)}
              />
              <HowItWorks />
              <ProgressSection />
              <FocusShieldShowcase versionName={apkInfo?.versionName} />
              <PermissionsSection />
              <DownloadSection apkInfo={apkInfo} />
              <WhyWarningSection />
              <UpcomingReleaseSection versionName={apkInfo?.versionName} />
              <FaqSection />
              <DeveloperStudioSection />
            </main>
            <Footer
              onOpenLegal={(tab) => setSiteLegalTab(tab)}
              onNavigatePage={(path) => navigateTo(path)}
              onOpenCookiePreferences={() => setCookieModalOpen(true)}
              onDemoClick={openFullScreenDemo}
              siteTheme={siteTheme}
              onChangeSiteTheme={setSiteTheme}
            />

            {!isFullScreenDemo && !showCookieBanner && !cookieModalOpen && <MobileInstallBar />}
          </>
        )}

        {isFullScreenDemo && (
          <FullScreenDemoPage
            {...simulatorProps}
            onClose={closeFullScreenDemo}
            onJumpToDownload={jumpToDownloadFromDemo}
          />
        )}

        <LegalModal
          openTab={siteLegalTab}
          onTabChange={(tab) => setSiteLegalTab(tab)}
          onClose={() => setSiteLegalTab(null)}
          onOpenCookiePreferences={() => setCookieModalOpen(true)}
        />

        <CookieConsent
          showBanner={showCookieBanner}
          isModalOpen={cookieModalOpen}
          uiPreferencesEnabled={cookieConsent?.uiPreferences ?? false}
          onAcceptOptional={() => handleSaveCookiePrefs(true)}
          onEssentialOnly={() => handleSaveCookiePrefs(false)}
          onSavePreferences={handleSaveCookiePrefs}
          onOpenModal={() => setCookieModalOpen(true)}
          onCloseModal={() => setCookieModalOpen(false)}
          onOpenCookiePolicy={() => setSiteLegalTab('cookies')}
        />
      </div>
    </MotionConfig>
  );
}
