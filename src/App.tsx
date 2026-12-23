import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import './i18n';
import {
  COMPACT_SECTIONS,
  ORDERED_COMPACT_PHOTOS,
  type CompactPhotoItem,
  type CompactSectionId,
} from './data/compactManifest';
import { useCompactLanguage } from './hooks/useCompactLanguage';
import { MovingPhotoWall } from './components/compact/MovingPhotoWall';
import { BackgroundGraphics } from './components/compact/BackgroundGraphics';
import { CompactHeader, type NavTarget } from './components/compact/CompactHeader';
import { CompactHero } from './components/compact/CompactHero';
import {
  EditorialSection,
  type InfoStripTopic,
} from './components/compact/EditorialSection';
import { CompactFooter } from './components/compact/CompactFooter';
import { MobileBottomNav } from './components/compact/MobileBottomNav';
import {
  IOSInstallSheet,
  OfflineIndicator,
  PWAInstallBanner,
} from './components/compact/PWAInstallUI';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWAInstall';
import type { RequestDraftState } from './components/compact/RequestDraftModal';
import type { TeamFormState, TeamModalMode } from './components/compact/TeamJoinModal';

// Lazy-load heavy PDF.js Manogat viewer and all dialogs so initial mobile bundle parses instantly
const ManogatPopup = lazy(() =>
  import('./components/modals/ManogatPopup').then((m) => ({ default: m.ManogatPopup })),
);
const CompactPhotoViewer = lazy(() =>
  import('./components/compact/CompactPhotoViewer').then((m) => ({ default: m.CompactPhotoViewer })),
);
const RequestDraftModal = lazy(() =>
  import('./components/compact/RequestDraftModal').then((m) => ({ default: m.RequestDraftModal })),
);
const TeamJoinModal = lazy(() =>
  import('./components/compact/TeamJoinModal').then((m) => ({ default: m.TeamJoinModal })),
);
const InfoStripModal = lazy(() =>
  import('./components/compact/InfoStripModal').then((m) => ({ default: m.InfoStripModal })),
);
const PrivacyPolicyModal = lazy(() =>
  import('./components/compact/PrivacyPolicyModal').then((m) => ({ default: m.PrivacyPolicyModal })),
);

const MANOGAT_SESSION_KEY = 'rn_manogat_seen_v1';

const NAV_TARGET_TO_ID: Record<NavTarget, string> = {
  home: 'home',
  work: 'planning',
  journey: 'journey',
  photos: 'neighbourhoods',
  contact: 'contact',
};

function screenIdToNavTarget(id: string): NavTarget {
  switch (id) {
    case 'home':
      return 'home';
    case 'planning':
      return 'work';
    case 'journey':
      return 'journey';
    case 'contact':
      return 'contact';
    default:
      return 'photos';
  }
}

export default function App() {
  const { lang, setLang, t } = useCompactLanguage();
  const isOnline = useOnlineStatus();
  const pwa = usePWAInstall();

  const scrollerRef = useRef<HTMLElement | null>(null);
  const lastViewerTriggerRef = useRef<HTMLElement | null>(null);

  const [activeScreenId, setActiveScreenId] = useState<string>('home');
  const [inViewSections, setInViewSections] = useState<Record<string, boolean>>({});
  const [hoveredWallPhotoId, setHoveredWallPhotoId] = useState<string | null>(null);

  // Manogat welcome popup (auto-opens once per session; does NOT reopen on language switch)
  const [manogatOpen, setManogatOpen] = useState(false);
  const [heroEntered, setHeroEntered] = useState(false);

  // Compact photo viewer (55 approved photos; ID 39 excluded)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // Feedback draft dialog (session-preserved state)
  const [requestOpen, setRequestOpen] = useState(false);
  const [draft, setDraft] = useState<RequestDraftState>({
    location: '',
    when: '',
    issue: '',
    reference: '',
  });

  // Join #Teamrajannaik / Feedback modal (session-preserved state)
  const [teamModalMode, setTeamModalMode] = useState<TeamModalMode | null>(null);
  const [teamForm, setTeamForm] = useState<TeamFormState>({
    fullName: '',
    mobile: '',
    contact: '',
    place: '',
    note: '',
    consent: false,
  });

  // Info strip modal (verified Section 02 projects & Section 04 public life summary)
  const [infoTopic, setInfoTopic] = useState<InfoStripTopic | null>(null);

  // Privacy Policy modal
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(MANOGAT_SESSION_KEY) === '1';
    } catch {
      seen = false;
    }

    const params = new URLSearchParams(window.location.search);
    const hasPhotoParam = params.has('photo');
    const hasHash = Boolean(window.location.hash && window.location.hash.length > 1);
    const skipPopup = seen || hasPhotoParam || hasHash || params.get('skipManogat') === '1';

    if (skipPopup) {
      setHeroEntered(true);
      if (hasPhotoParam) {
        const pid = params.get('photo');
        const foundIdx = ORDERED_COMPACT_PHOTOS.findIndex((p) => p.id === pid || String(p.num) === pid);
        if (foundIdx >= 0) setViewerIndex(foundIdx);
      }
      if (hasHash) {
        const targetId = window.location.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
        }, 80);
      }
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(MANOGAT_SESSION_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
      setManogatOpen(true);
    }, 180);

    return () => window.clearTimeout(timer);
  }, []);

  const handleCloseManogat = useCallback(() => {
    setManogatOpen(false);
    setHeroEntered(true);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const sectionIds = ['home', ...COMPACT_SECTIONS.map((s) => s.id), 'contact'];
    let raf = 0;

    const updateScrollState = () => {
      raf = 0;
      const maxScroll = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      const top = scroller.scrollTop;
      const progress = Math.max(0, Math.min(1, top / maxScroll));
      const clamped = Math.max(0, Math.min(480, top));

      // Write scroll progress & parallax straight to CSS custom properties (ZERO React re-renders during scroll!)
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--rn-scroll-progress', progress.toFixed(4));
      rootStyle.setProperty('--rn-hero-y', `${(clamped * -0.1).toFixed(1)}px`);
      rootStyle.setProperty('--rn-portrait-y', `${(clamped * 0.06).toFixed(1)}px`);

      if (top + scroller.clientHeight >= scroller.scrollHeight - 80) {
        setActiveScreenId((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      // Robust midpoint active-section detection that works for tall natural-height mobile sections
      const probeY = top + scroller.clientHeight * 0.36;
      let matched = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= probeY) {
          matched = id;
        }
      }
      setActiveScreenId((prev) => (prev === matched ? prev : matched));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const nodes = COMPACT_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (n): n is HTMLElement => Boolean(n),
    );

    const revealObs = new IntersectionObserver(
      (entries) => {
        setInViewSections((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const entry of entries) {
            if (entry.isIntersecting && !next[entry.target.id]) {
              next[entry.target.id] = true;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      {
        root: scroller,
        threshold: 0.02,
        rootMargin: '80px 0px',
      },
    );

    for (const node of nodes) {
      revealObs.observe(node);
    }

    return () => {
      revealObs.disconnect();
    };
  }, []);

  const scrollToElementId = useCallback((id: string) => {
    const scroller = scrollerRef.current;
    const el = document.getElementById(id);
    if (!scroller || !el) return;
    if (id === 'home') {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveScreenId('home');
      return;
    }
    if (id === 'contact') {
      scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
      setActiveScreenId('contact');
      return;
    }
    scroller.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    setActiveScreenId(id);
    setInViewSections((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const handleNavigateTarget = useCallback(
    (target: NavTarget) => {
      scrollToElementId(NAV_TARGET_TO_ID[target]);
    },
    [scrollToElementId],
  );

  const handleNavigateSection = useCallback(
    (sectionId: CompactSectionId) => {
      scrollToElementId(sectionId);
    },
    [scrollToElementId],
  );

  const handleSelectPhoto = useCallback((photo: CompactPhotoItem, triggerEl: HTMLElement) => {
    lastViewerTriggerRef.current = triggerEl;
    setViewerIndex(photo.viewerIndex);
  }, []);

  const handleCloseViewer = useCallback(() => {
    setViewerIndex(null);
    requestAnimationFrame(() => {
      lastViewerTriggerRef.current?.focus?.({ preventScroll: true });
    });
  }, []);

  const handleOpenManogat = useCallback(() => setManogatOpen(true), []);
  const handleOpenRequest = useCallback(() => setRequestOpen(true), []);
  const handleOpenGallery = useCallback(() => setViewerIndex(0), []);
  const handleOpenJoin = useCallback(() => setTeamModalMode('join'), []);
  const handleOpenFeedback = useCallback(() => setTeamModalMode('feedback'), []);
  const handleOpenPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const handleCloseTeamModal = useCallback(() => setTeamModalMode(null), []);
  const handleCloseRequest = useCallback(() => setRequestOpen(false), []);
  const handleCloseInfoTopic = useCallback(() => setInfoTopic(null), []);
  const handleClosePrivacy = useCallback(() => setPrivacyOpen(false), []);
  const handleBackToTop = useCallback(() => scrollToElementId('home'), [scrollToElementId]);
  const handleClickWallPhoto = useCallback((idx: number) => setViewerIndex(idx), []);
  const handleInstallApp = useCallback(() => {
    void pwa.triggerInstall();
  }, [pwa.triggerInstall]);

  const anyModalOpen =
    manogatOpen ||
    viewerIndex !== null ||
    requestOpen ||
    teamModalMode !== null ||
    infoTopic !== null ||
    privacyOpen ||
    pwa.showIOSGuide;

  const activeNav = screenIdToNavTarget(activeScreenId);
  const heroActive = activeScreenId === 'home';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#FCFAF6] text-[#091B35]">
      <a
        href="#neighbourhoods"
        onClick={(e) => {
          e.preventDefault();
          scrollToElementId('neighbourhoods');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-full focus:bg-[#091B35] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.aria.skipToContent}
      </a>

      {/* Persistent 4-row continuous 55-photo moving wall (94% hero / 40% editorial sections) */}
      <MovingPhotoWall
        paused={anyModalOpen}
        heroActive={heroActive}
        hoveredPhotoId={heroActive ? hoveredWallPhotoId : null}
      />

      {/* Lightweight transparent Navy/Saffron/Gold ambient silk curves (WebGL lazy-loaded desktop-only) */}
      <BackgroundGraphics
        heroActive={heroActive}
        paused={anyModalOpen}
      />

      {/* Sticky white header (68px desktop / 58px mobile) */}
      <CompactHeader
        lang={lang}
        setLang={setLang}
        t={t}
        activeNav={activeNav}
        onNavigateTarget={handleNavigateTarget}
        onNavigateSection={handleNavigateSection}
        onOpenManogat={handleOpenManogat}
        onOpenRequest={handleOpenRequest}
        onOpenGallery={handleOpenGallery}
        onBackToTop={handleBackToTop}
        showInstallOption={pwa.canPromptInstall}
        onInstallApp={handleInstallApp}
      />

      {/* Main vertical snap scroll container */}
      <main id="portfolio-scroller" ref={scrollerRef} className="rn-scroller">
        {/* Full-screen Navy homepage hero */}
        <CompactHero
          lang={lang}
          t={t}
          entered={heroEntered}
          motionPaused={anyModalOpen}
          onOpenManogat={handleOpenManogat}
          onHoverWallPhoto={setHoveredWallPhotoId}
          onClickWallPhoto={handleClickWallPhoto}
        />

        {/* Exactly 7 editorial sections (55 unique approved photos; ID 39 excluded) */}
        {COMPACT_SECTIONS.map((section) => (
          <EditorialSection
            key={section.id}
            section={section}
            lang={lang}
            t={t}
            inView={Boolean(inViewSections[section.id])}
            isActive={activeScreenId === section.id}
            globalPaused={anyModalOpen}
            onSelectPhoto={handleSelectPhoto}
            onOpenInfoTopic={setInfoTopic}
          />
        ))}

        {/* 3-Band Social Strip + Join #Teamrajannaik Banner + #091522 Navy Footer */}
        <CompactFooter
          t={t}
          onOpenJoin={handleOpenJoin}
          onOpenFeedback={handleOpenFeedback}
          onOpenRequest={handleOpenRequest}
          onOpenGallery={handleOpenGallery}
          onOpenManogat={handleOpenManogat}
          onOpenPrivacy={handleOpenPrivacy}
          onNavigateSection={handleNavigateSection}
          onBackToTop={handleBackToTop}
        />
      </main>

      {/* Fixed mobile bottom navigation with Lucide SVG icons */}
      <MobileBottomNav
        activeNav={activeNav}
        t={t}
        onNavigateTarget={handleNavigateTarget}
      />

      {/* Lazy-loaded modals & PDF.js Manogat viewer (only downloaded when opened) */}
      <Suspense fallback={null}>
        {manogatOpen && (
          <ManogatPopup
            open={manogatOpen}
            onClose={handleCloseManogat}
            labels={t.manogat}
          />
        )}

        {viewerIndex !== null && (
          <CompactPhotoViewer
            photos={ORDERED_COMPACT_PHOTOS}
            activeIndex={viewerIndex}
            lang={lang}
            t={t}
            onChangeIndex={setViewerIndex}
            onClose={handleCloseViewer}
          />
        )}

        {teamModalMode !== null && (
          <TeamJoinModal
            mode={teamModalMode}
            t={t}
            form={teamForm}
            onChangeForm={setTeamForm}
            onClose={handleCloseTeamModal}
          />
        )}

        {requestOpen && (
          <RequestDraftModal
            open={requestOpen}
            lang={lang}
            t={t}
            draft={draft}
            onChangeDraft={setDraft}
            onClose={handleCloseRequest}
          />
        )}

        {infoTopic !== null && (
          <InfoStripModal
            topic={infoTopic}
            lang={lang}
            t={t}
            onClose={handleCloseInfoTopic}
          />
        )}

        {privacyOpen && (
          <PrivacyPolicyModal
            open={privacyOpen}
            t={t}
            onClose={handleClosePrivacy}
          />
        )}
      </Suspense>

      {/* Discreet mobile PWA install banner (appears after ~8s for eligible visitors) */}
      <PWAInstallBanner
        visible={pwa.showBanner && !anyModalOpen}
        t={t}
        onInstall={handleInstallApp}
        onDismiss={pwa.dismissBanner}
      />

      {/* iPhone Safari Add-to-Home-Screen instruction sheet */}
      <IOSInstallSheet
        open={pwa.showIOSGuide}
        t={t}
        onClose={pwa.closeIOSGuide}
      />

      {/* Offline status indicator */}
      <OfflineIndicator online={isOnline} t={t} />
    </div>
  );
}
