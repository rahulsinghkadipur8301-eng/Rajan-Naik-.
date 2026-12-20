import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BACKGROUND_WALL_ROWS, getWallPhoto, type WallPhotoRef } from '../../data/compactManifest';

interface MovingPhotoWallProps {
  paused: boolean;
  heroActive: boolean;
  hoveredPhotoId?: string | null;
}

// Verified lightweight approved fallback thumbnails (ID 39 permanently excluded)
const FALLBACK_THUMBS = [
  '/images/gallery-thumb/14-welcome-portrait.webp',
  '/images/gallery-thumb/01-meeting-address.webp',
  '/images/gallery-thumb/09-infra-site-visit.webp',
  '/images/gallery-thumb/28-view-from-the-stage.webp',
  '/images/gallery-thumb/22-tiranga-yatra-walk.webp',
  '/images/gallery-thumb/34-blood-donation-drive.webp',
  '/images/gallery-thumb/41-evening-welcome.webp',
  '/images/gallery-thumb/02-ceremonial-presentation.webp',
] as const;

interface WallMetrics {
  viewportW: number;
  rowH: number;
  gap: number;
}

function measureWallFallback(): WallMetrics {
  if (typeof window === 'undefined') {
    return { viewportW: 1440, rowH: 196, gap: 8 };
  }
  const vw = window.innerWidth || 390;
  const vh = window.visualViewport?.height || window.innerHeight || 800;
  const isMobile = vw < 768;
  const headerH = isMobile ? 58 : 68;
  const bottomNavH = isMobile ? 64 : 0;
  const gap = isMobile ? 5 : 8;
  const availH = Math.max(240, vh - headerH - bottomNavH);
  const rowH = Math.max(60, Math.floor((availH - gap * 5) / 4));
  return { viewportW: vw, rowH, gap };
}

/**
 * 4-row continuous moving photo wall (55 unique approved photos; ID 39 excluded):
 * - Uses CSS Grid repeat(4, minmax(0, 1fr)) so all 4 rows always share equal visible height on iPhone Safari & Android Chrome
 * - Computes explicit pixel tile width/height from ResizeObserver so tiles never collapse before images decode
 * - Repeats row items mathematically so each duplicated .rn-wall-set is always wider than the viewport (zero seams/gaps)
 * - Uses lightweight WebP thumbnails with fallback recovery and zero CSS filter on animated GPU layers
 * - Uses static CSS animation durations (55–85s) so rerenders, scrolls, language switches, and toolbar resizes never reset loops
 */
export const MovingPhotoWall: React.FC<MovingPhotoWallProps> = ({
  paused,
  heroActive,
  hoveredPhotoId = null,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [tabHidden, setTabHidden] = useState(false);
  const [metrics, setMetrics] = useState<WallMetrics>(() => measureWallFallback());
  const [brokenSrcMap, setBrokenSrcMap] = useState<Record<string, string>>({});

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Track exact container size smoothly across iOS Safari toolbar collapse/expand & orientation changes
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vw = Math.max(280, Math.round(rect.width || window.innerWidth));
      const vh = Math.max(240, Math.round(rect.height || window.innerHeight - 122));
      const gap = vw < 768 ? 5 : 8;
      const rowH = Math.max(56, Math.floor((vh - gap * 5) / 4));

      setMetrics((prev) => {
        if (Math.abs(prev.viewportW - vw) < 2 && Math.abs(prev.rowH - rowH) < 2 && prev.gap === gap) {
          return prev;
        }
        return { viewportW: vw, rowH, gap };
      });
    };

    const scheduleUpdate = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();

    const ro = new ResizeObserver(scheduleUpdate);
    ro.observe(el);
    window.addEventListener('orientationchange', scheduleUpdate, { passive: true });
    window.visualViewport?.addEventListener('resize', scheduleUpdate);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('orientationchange', scheduleUpdate);
      window.visualViewport?.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  // Memoize approved 4-row photo metadata once (never changes on rerender/language change)
  const rowsData = useMemo(
    () =>
      BACKGROUND_WALL_ROWS.map((row) => ({
        ...row,
        photos: row.photoIds.map((num) => getWallPhoto(num)),
      })),
    [],
  );

  // Decode replacement thumbnails ahead of display so sliding rows never show blank cards
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;
    const thumbsToWarm = rowsData.flatMap((row) => row.photos.slice(0, 6).map((p) => p.thumbSrc));
    const preloadBatch = (startIdx: number) => {
      if (cancelled || startIdx >= thumbsToWarm.length) return;
      const end = Math.min(thumbsToWarm.length, startIdx + 4);
      for (let i = startIdx; i < end; i++) {
        const img = new Image();
        img.decoding = 'async';
        img.src = thumbsToWarm[i];
        img.decode?.().catch(() => {});
      }
      window.setTimeout(() => preloadBatch(end), 120);
    };
    const startTimer = window.setTimeout(() => preloadBatch(0), 60);
    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
    };
  }, [rowsData]);

  const handleTileError = useCallback((photo: WallPhotoRef) => {
    const fallbackUrl = FALLBACK_THUMBS[photo.num % FALLBACK_THUMBS.length];
    const img = new Image();
    img.src = fallbackUrl;
    const apply = () => {
      setBrokenSrcMap((prev) => {
        if (prev[photo.id] === fallbackUrl) return prev;
        return { ...prev, [photo.id]: fallbackUrl };
      });
    };
    if (typeof img.decode === 'function') {
      img.decode().then(apply).catch(apply);
    } else {
      apply();
    }
  }, []);

  const isPaused = paused || tabHidden;

  return (
    <div
      ref={viewportRef}
      className="rn-wall-viewport"
      data-paused={isPaused ? 'true' : 'false'}
      data-hero={heroActive ? 'true' : 'false'}
      data-testid="moving-photo-wall"
      aria-hidden="true"
      style={
        {
          '--wall-row-h': `${metrics.rowH}px`,
          '--wall-gap': `${metrics.gap}px`,
        } as React.CSSProperties
      }
    >
      {/* Lightweight warm photographic base fallback so empty grey/white areas can NEVER appear during slow load */}
      <div className="rn-wall-fallback" aria-hidden="true" />

      {/* 4 equal-height CSS Grid rows (repeat(4, minmax(0, 1fr))) — zero nested CSS filters */}
      <div className="rn-wall-grid">
        {rowsData.map((row, rowIdx) => {
          // Compute exact single-sequence pixel width so each duplicated .rn-wall-set always exceeds viewport width
          const baseSetWidth = row.photos.reduce((sum, photo) => {
            const tileW = Math.max(76, Math.round(metrics.rowH * photo.ratio));
            return sum + tileW + metrics.gap;
          }, 0);
          const repeatCount = Math.max(1, Math.ceil((metrics.viewportW + 240) / Math.max(320, baseSetWidth)));
          const expandedPhotos =
            repeatCount === 1
              ? row.photos
              : Array.from({ length: repeatCount }, () => row.photos).flat();

          return (
            <div key={row.id} className="rn-wall-row" data-wall-row={row.id}>
              <div
                className={`rn-wall-track rn-wall-track-${rowIdx + 1}`}
                data-dir={row.direction}
              >
                {[0, 1].map((copyIdx) => (
                  <div key={copyIdx} className="rn-wall-set">
                    {expandedPhotos.map((photo, tileIdx) => {
                      const tileW = Math.max(76, Math.round(metrics.rowH * photo.ratio));
                      const src = brokenSrcMap[photo.id] ?? photo.thumbSrc;
                      const isInitialVisible = copyIdx === 0 && tileIdx < 5;
                      return (
                        <div
                          key={`${row.id}-${copyIdx}-${tileIdx}-${photo.id}`}
                          className="rn-wall-tile"
                          data-wall-photo-id={photo.id}
                          data-viewer-index={photo.viewerIndex}
                          data-hovered={hoveredPhotoId === photo.id ? 'true' : 'false'}
                          style={{
                            width: `${tileW}px`,
                            height: `${metrics.rowH}px`,
                          }}
                        >
                          <img
                            src={src}
                            alt=""
                            width={tileW}
                            height={metrics.rowH}
                            loading="eager"
                            decoding={isInitialVisible ? 'sync' : 'async'}
                            fetchPriority={isInitialVisible ? 'high' : 'low'}
                            draggable={false}
                            onError={() => handleTileError(photo)}
                          />
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Uniform warm ivory veil for editorial sections 01–07 ONLY (NO CSS filter on animated GPU layers!) */}
      <div className="rn-wall-ivory-veil" aria-hidden="true" />
    </div>
  );
};
