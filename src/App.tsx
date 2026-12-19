import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { CompactPhotoViewer } from './components/compact/CompactPhotoViewer';
import {
  RequestDraftModal,
  type RequestDraftState,
} from './components/compact/RequestDraftModal';
import { InfoStripModal } from './components/compact/InfoStripModal';
import { MobileBottomNav } from './components/compact/MobileBottomNav';
import { ManogatPopup } from './components/modals/ManogatPopup';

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

  const scrollerRef = useRef<HTMLElement | null>(null);
  const lastViewerTriggerRef = useRef<HTMLElement | null>(null);

  const [motionPaused, setMotionPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeScreenId, setActiveScreenId] = useState<string>('home');
  const [inViewSections, setInViewSections] = useState<Record<string, boolean>>({});

  // Manogat welcome popup (auto-opens once per session; does NOT reopen on language switch)
  const [manogatOpen, setManogatOpen] = useState(false);
  const [heroEntered, setHeroEntered] = useState(false);

  // Compact photo viewer
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // Request draft dialog (session-preserved state)
  const [requestOpen, setRequestOpen] = useState(false);
  const [draft, setDraft] = useState<RequestDraftState>({
    location: '',
    when: '',
    issue: '',
    reference: '',
  });

  // Info strip modal (verified Section 02 projects & Section 04 public life summary)
  const [infoTopic, setInfoTopic] = useState<InfoStripTopic | null>(null);

  // Check session storage once on mount for automatic Manogat letter welcome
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

  // Track scroll progress inside the snap container
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const updateProgress = () => {
      const maxScroll = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      setScrollProgress(Math.max(0, Math.min(1, scroller.scrollTop / maxScroll)));

      // Footer proximity detection for Contact active state
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 90) {
        setActiveScreenId('contact');
      }
    };

    updateProgress();
    scroller.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      scroller.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Track active section and reveal states via IntersectionObserver rooted in #portfolio-scroller
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const ids = ['home', ...COMPACT_SECTIONS.map((s) => s.id), 'contact'];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => Boolean(n));

    const activeObs = new IntersectionObserver(
      (entries) => {
        let bestId: string | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = entry.target.id;
          }
        }
        if (bestId && bestRatio >= 0.45) {
          setActiveScreenId(bestId);
        }
      },
      {
        root: scroller,
        threshold: [0.25, 0.45, 0.65, 0.85],
      },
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
        threshold: 0.12,
      },
    );

    for (const node of nodes) {
      activeObs.observe(node);
      if (node.id !== 'home' && node.id !== 'contact') {
        revealObs.observe(node);
      }
    }

    return () => {
      activeObs.disconnect();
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

  const anyModalOpen = manogatOpen || viewerIndex !== null || requestOpen || infoTopic !== null;
  const activeNav = screenIdToNavTarget(activeScreenId);
  const heroActive = activeScreenId === 'home';

  return (
    <div className="relative h-full w-full overflow-hidden bg-white text-[#142F26]">
      <a
        href="#neighbourhoods"
        onClick={(e) => {
          e.preventDefault();
          scrollToElementId('neighbourhoods');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-full focus:bg-[#104D3E] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.aria.skipToContent}
      </a>

      {/* Single persistent continuous 4 × 14 moving photo wall */}
      <MovingPhotoWall paused={motionPaused || anyModalOpen} />

      {/* Lightweight transparent Three.js ambient ribbons + gold contours */}
      <BackgroundGraphics
        scrollProgress={scrollProgress}
        heroActive={heroActive}
        paused={motionPaused || anyModalOpen}
      />

      {/* Sticky white header (68px desktop / 54px mobile) */}
      <CompactHeader
        lang={lang}
        setLang={setLang}
        t={t}
        activeNav={activeNav}
        scrollProgress={scrollProgress}
        onNavigateTarget={handleNavigateTarget}
        onNavigateSection={handleNavigateSection}
        onOpenManogat={() => setManogatOpen(true)}
        onOpenRequest={() => setRequestOpen(true)}
        onOpenGallery={() => setViewerIndex(0)}
        onBackToTop={() => scrollToElementId('home')}
      />

      {/* Main vertical snap scroll container */}
      <main
        id="portfolio-scroller"
        ref={scrollerRef}
        className="rn-scroller"
      >
        {/* Full-screen centered homepage */}
        <CompactHero
          lang={lang}
          t={t}
          entered={heroEntered}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((v) => !v)}
          onOpenManogat={() => setManogatOpen(true)}
          onScrollNext={() => scrollToElementId('neighbourhoods')}
        />

        {/* Exactly 7 full-screen editorial sections (8 unique photos each = 56 total) */}
        {COMPACT_SECTIONS.map((section) => (
          <EditorialSection
            key={section.id}
            section={section}
            lang={lang}
            t={t}
            inView={Boolean(inViewSections[section.id])}
            onSelectPhoto={handleSelectPhoto}
            onOpenInfoTopic={setInfoTopic}
          />
        ))}

        {/* Compact burnt-orange/copper footer (auto-height, NOT full screen) */}
        <CompactFooter
          t={t}
          onOpenRequest={() => setRequestOpen(true)}
          onOpenGallery={() => setViewerIndex(0)}
          onOpenManogat={() => setManogatOpen(true)}
          onNavigateSection={handleNavigateSection}
          onBackToTop={() => scrollToElementId('home')}
        />
      </main>

      {/* Fixed mobile bottom navigation with 5 custom SVG line icons */}
      <MobileBottomNav
        activeNav={activeNav}
        t={t}
        onNavigateTarget={handleNavigateTarget}
      />

      {/* Introductory Manogat PDF letter modal */}
      <ManogatPopup
        open={manogatOpen}
        onClose={handleCloseManogat}
        labels={t.manogat}
      />

      {/* Compact floating dark forest-green Photo Viewer */}
      <CompactPhotoViewer
        photos={ORDERED_COMPACT_PHOTOS}
        activeIndex={viewerIndex}
        lang={lang}
        t={t}
        onChangeIndex={setViewerIndex}
        onClose={handleCloseViewer}
      />

      {/* Compact ivory Request Draft dialog (UTF-8 .txt download) */}
      <RequestDraftModal
        open={requestOpen}
        lang={lang}
        t={t}
        draft={draft}
        onChangeDraft={setDraft}
        onClose={() => setRequestOpen(false)}
      />

      {/* Verified project & public life summary modal for Section 02 & 04 strips */}
      <InfoStripModal
        topic={infoTopic}
        lang={lang}
        t={t}
        onClose={() => setInfoTopic(null)}
      />
    </div>
  );
}
