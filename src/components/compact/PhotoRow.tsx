import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  TOTAL_APPROVED_PHOTOS,
  type CompactLang,
  type CompactPhotoItem,
} from '../../data/compactManifest';

interface PhotoRowProps {
  photos: CompactPhotoItem[];
  lang: CompactLang;
  openLabel: string;
  prevLabel: string;
  nextLabel: string;
  pauseSlideshowLabel: string;
  resumeSlideshowLabel: string;
  active: boolean;
  globalPaused: boolean;
  onSelectPhoto: (photo: CompactPhotoItem, triggerEl: HTMLElement) => void;
}

const isTouchPointer = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
};

/**
 * Preload and decode a photo before swapping so cards NEVER flash blank white.
 */
function preloadAndDecode(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    if (img.complete) {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
      return;
    }
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
  });
}

/**
 * Double-buffered automatic 2-second photo deck:
 * - Preloads and decodes incoming photos BEFORE crossfading (zero blank white flashes).
 * - Smooth 500ms opacity + subtle scale crossfade between slides.
 * - Handles odd-numbered groups (e.g. Section 06 Row 2 with 3 photos: 01–02 then 03).
 * - Pauses on hover, focus, manual interaction, open viewer, offscreen, or reduced motion.
 * - Includes Previous, Next, Pause/Play controls and accurate counter.
 */
export const PhotoRow: React.FC<PhotoRowProps> = React.memo(({
  photos,
  lang,
  openLabel,
  prevLabel,
  nextLabel,
  pauseSlideshowLabel,
  resumeSlideshowLabel,
  active,
  globalPaused,
  onSelectPhoto,
}) => {
  const total = photos.length;
  const maxSlides = Math.max(1, Math.ceil(total / 2));
  const rootRef = useRef<HTMLDivElement | null>(null);
  const transitionIdRef = useRef(0);

  const [slide, setSlide] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [manualCooldown, setManualCooldown] = useState(false);
  const [isVisibleOnScreen, setIsVisibleOnScreen] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(active);
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    if (photos[0]) init[photos[0].mediumSrc] = true;
    if (photos[1]) init[photos[1].mediumSrc] = true;
    return init;
  });

  // Track both exact on-screen visibility (for slideshow playback) and near-viewport proximity (for lazy prefetch)
  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisibleOnScreen(active);
      setIsNearViewport(true);
      return;
    }
    const visObs = new IntersectionObserver(
      (entries) => {
        setIsVisibleOnScreen(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.15 },
    );
    const nearObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          nearObs.disconnect();
        }
      },
      { rootMargin: '420px 0px' },
    );
    visObs.observe(node);
    nearObs.observe(node);
    return () => {
      visObs.disconnect();
      nearObs.disconnect();
    };
  }, [active]);

  // Preload & decode remaining photos in this small group (3–4 items) ONLY once section approaches view
  useEffect(() => {
    if (!active && !isVisibleOnScreen && !isNearViewport) return;
    let cancelled = false;
    photos.forEach((p) => {
      preloadAndDecode(p.mediumSrc).then(() => {
        if (cancelled) return;
        setLoadedSrcs((prev) => (prev[p.mediumSrc] ? prev : { ...prev, [p.mediumSrc]: true }));
      });
    });
    return () => {
      cancelled = true;
    };
  }, [active, isVisibleOnScreen, isNearViewport, photos]);

  // Ensure slide stays decoded BEFORE switching visible index
  const goToSlide = useCallback(
    async (nextIdx: number) => {
      const normalized = ((nextIdx % maxSlides) + maxSlides) % maxSlides;
      const start = normalized * 2;
      const targets = photos.slice(start, start + 2);
      const reqId = ++transitionIdRef.current;
      await Promise.all(targets.map((p) => preloadAndDecode(p.mediumSrc)));
      if (transitionIdRef.current !== reqId) return;
      setLoadedSrcs((prev) => {
        const next = { ...prev };
        let changed = false;
        for (const p of targets) {
          if (!next[p.mediumSrc]) {
            next[p.mediumSrc] = true;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
      setSlide(normalized);
    },
    [maxSlides, photos],
  );

  // Brief pause after manual Prev/Next click so user can inspect chosen photos
  useEffect(() => {
    if (!manualCooldown) return;
    const t = window.setTimeout(() => setManualCooldown(false), 3500);
    return () => window.clearTimeout(t);
  }, [manualCooldown]);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isPaused =
    userPaused ||
    hovered ||
    focused ||
    manualCooldown ||
    globalPaused ||
    (!active && !isVisibleOnScreen) ||
    !isVisibleOnScreen ||
    reducedMotion ||
    maxSlides <= 1;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      void goToSlide(slide + 1);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isPaused, goToSlide, slide]);

  const handleManualStep = (delta: number) => {
    setManualCooldown(true);
    void goToSlide(slide + delta);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isTouchPointer() || e.pointerType !== 'mouse') return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    btn.style.setProperty('--rx', `${(-py * 4).toFixed(2)}deg`);
    btn.style.setProperty('--ry', `${(px * 4).toFixed(2)}deg`);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    btn.style.setProperty('--rx', '0deg');
    btn.style.setProperty('--ry', '0deg');
  };

  // Partition slides for double-buffered crossfade slots
  const slides: CompactPhotoItem[][] = [];
  for (let i = 0; i < total; i += 2) {
    slides.push(photos.slice(i, i + 2));
  }

  const activeSlidePhotos = slides[slide] ?? [];
  const startIdx = slide * 2;
  const firstDisplay = String(startIdx + 1).padStart(2, '0');
  const lastDisplay = String(Math.min(total, startIdx + activeSlidePhotos.length)).padStart(2, '0');
  const totalDisplay = String(total).padStart(2, '0');
  const counterText =
    activeSlidePhotos.length === 1
      ? `${firstDisplay} / ${totalDisplay}`
      : `${firstDisplay}–${lastDisplay} / ${totalDisplay}`;

  const isSingleCardSlide = activeSlidePhotos.length === 1;

  return (
    <div
      ref={rootRef}
      className="rn-deck w-full min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      data-testid={`photo-deck-${photos[0]?.sectionId ?? 'row'}-${photos[0]?.row ?? 1}`}
      data-active-slide={slide}
    >
      {/* Two persistent 4:3 slots (or centered single slot on odd final slide) with stacked crossfade layers */}
      <div
        className={`grid w-full gap-3 sm:gap-3.5 lg:gap-4 ${
          isSingleCardSlide ? 'mx-auto w-full grid-cols-1 sm:max-w-[72%]' : 'grid-cols-1 sm:grid-cols-2'
        }`}
      >
        {(isSingleCardSlide ? [0] : [0, 1]).map((slotIdx) => {
          const activePhoto = activeSlidePhotos[slotIdx] ?? activeSlidePhotos[0];
          if (!activePhoto) return null;
          const activeAlt = activePhoto.alt[lang] || activePhoto.alt.en;

          return (
            <button
              key={slotIdx}
              type="button"
              className="rn-deck-card"
              data-testid={`editorial-photo-${activePhoto.id}`}
              data-photo-id={activePhoto.id}
              aria-label={`${openLabel}: ${activeAlt} (${activePhoto.id} / ${TOTAL_APPROVED_PHOTOS})`}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onClick={(e) => onSelectPhoto(activePhoto, e.currentTarget)}
            >
              {/* Keep visible slide mounted; mount secondary slides only as deck approaches viewport */}
              {slides.map((sPhotos, sIdx) => {
                const candidate = sPhotos[slotIdx];
                if (!candidate) return null;
                const isCurrent = sIdx === slide;
                const shouldLoad = isCurrent || (isNearViewport && Boolean(loadedSrcs[candidate.mediumSrc])) || active || isVisibleOnScreen;
                if (!shouldLoad) return null;
                return (
                  <img
                    key={candidate.id}
                    src={candidate.mediumSrc}
                    alt={isCurrent ? activeAlt : ''}
                    aria-hidden={!isCurrent}
                    width={candidate.w}
                    height={candidate.h}
                    loading={isNearViewport || active || isVisibleOnScreen ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    data-visible={isCurrent ? 'true' : 'false'}
                    className="rn-deck-layer select-none"
                    style={{
                      objectPosition:
                        candidate.ratio < 0.9
                          ? 'center 18%'
                          : candidate.desktopFocal || 'center 25%',
                    }}
                  />
                );
              })}
            </button>
          );
        })}
      </div>

      {/* Controls row: Pause/Play + accurate counter + Previous / Next */}
      {maxSlides > 1 && (
        <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5 md:mt-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-label={userPaused ? resumeSlideshowLabel : pauseSlideshowLabel}
              aria-pressed={userPaused}
              data-testid={`deck-pause-btn-${photos[0]?.sectionId}-${photos[0]?.row}`}
              className="rn-icon-circle h-9 w-9 text-[#091B35]"
            >
              {userPaused ? (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" strokeWidth={2.2} />
              ) : (
                <Pause className="h-3.5 w-3.5" strokeWidth={2.2} />
              )}
            </button>

            <span
              className="rn-text-over-wall px-1.5 text-[12.5px] font-bold tabular-nums text-[#A94308] md:text-[13px]"
              data-testid={`deck-counter-${photos[0]?.sectionId}-${photos[0]?.row}`}
            >
              {counterText}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleManualStep(-1)}
              aria-label={prevLabel}
              data-testid={`deck-prev-btn-${photos[0]?.sectionId}-${photos[0]?.row}`}
              className="rn-icon-circle h-9 w-9 text-[#091B35]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={() => handleManualStep(1)}
              aria-label={nextLabel}
              data-testid={`deck-next-btn-${photos[0]?.sectionId}-${photos[0]?.row}`}
              className="rn-icon-circle h-9 w-9 text-[#091B35]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
});
PhotoRow.displayName = 'PhotoRow';
