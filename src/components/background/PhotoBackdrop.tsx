import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PHOTOS, type PhotoRecord } from '../../data/photos';
import { getPhotoDims, getPhotoThumbSrc } from '../../data/photoMedia';
import { useMotion } from '../../contexts/MotionContext';

const GUTTER = 8; // px white gutter between tiles and rows

/**
 * Interleave all 56 unique photographs deterministically across 4 rows of 14,
 * mixing themes and orientations evenly so adjacent tiles stay visually diverse
 * and every ID 01..56 appears exactly once per loop cycle.
 */
function buildInterleavedRows(): PhotoRecord[][] {
  // Sort by category first so round-robin interleaves themes across all 4 rows
  const byCat = new Map<string, PhotoRecord[]>();
  for (const photo of PHOTOS) {
    const list = byCat.get(photo.category) ?? [];
    list.push(photo);
    byCat.set(photo.category, list);
  }
  const ordered: PhotoRecord[] = [];
  const buckets = Array.from(byCat.values());
  let remaining = true;
  let round = 0;
  while (remaining) {
    remaining = false;
    for (const bucket of buckets) {
      if (round < bucket.length) {
        ordered.push(bucket[round]);
        remaining = true;
      }
    }
    round++;
  }

  // Round-robin into 4 balanced rows of 14 unique IDs
  const rows: PhotoRecord[][] = [[], [], [], []];
  ordered.forEach((photo, idx) => {
    rows[idx % 4].push(photo);
  });
  return rows;
}

interface RowMeta {
  photos: PhotoRecord[];
  tileWidths: number[];
  loopWidth: number;
  baseSpeedDesktop: number; // px/s (signed: negative = left, positive = right)
  baseSpeedMobile: number;
}

declare global {
  interface Window {
    __PHOTO_WALL_SPEED__?: number;
    __PHOTO_WALL_OFFSETS__?: number[];
  }
}

export const PhotoBackdrop: React.FC = () => {
  const { isPaused } = useMotion();
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const rowRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const offsetsRef = useRef<number[]>([0, 0, 0, 0]);
  const scrollBoostRef = useRef(0);
  const lastScrollRef = useRef(0);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setViewport({ w: window.innerWidth, h: window.innerHeight });
      }, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const rawRows = useMemo(() => buildInterleavedRows(), []);

  // Row height ~25% of viewport, preserving natural aspect ratio on every tile
  const isMobile = viewport.w < 768;
  const rowHeight = useMemo(() => {
    const raw = (viewport.h - GUTTER * 5) / 4;
    return Math.max(105, Math.min(280, Math.round(raw)));
  }, [viewport.h]);

  const rowsMeta = useMemo<RowMeta[]>(() => {
    const speedsDesktop = [-19, 17, -22, 18]; // alternating directions, 16-24 px/s
    const speedsMobile = [-12, 11, -14, 13]; // alternating directions, 10-16 px/s
    const maxTileWidth = isMobile ? Math.max(180, viewport.w - 24) : 520;

    return rawRows.map((photos, rowIndex) => {
      const tileWidths = photos.map((photo) => {
        const { ratio } = getPhotoDims(photo.id);
        // Compute natural width from fixed row height, clamped cleanly so ultrawide fits mobile width
        return Math.max(88, Math.min(maxTileWidth, Math.round(rowHeight * ratio)));
      });
      const loopWidth = tileWidths.reduce((acc, w) => acc + w + GUTTER, 0);
      return {
        photos,
        tileWidths,
        loopWidth,
        baseSpeedDesktop: speedsDesktop[rowIndex],
        baseSpeedMobile: speedsMobile[rowIndex],
      };
    });
  }, [rawRows, rowHeight, isMobile, viewport.w]);

  const rowsMetaRef = useRef(rowsMeta);
  useEffect(() => {
    rowsMetaRef.current = rowsMeta;
  }, [rowsMeta]);

  // Subtle eased scroll parallax velocity boost (never jarring)
  useEffect(() => {
    lastScrollRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollRef.current;
      lastScrollRef.current = y;
      scrollBoostRef.current = Math.max(-45, Math.min(45, scrollBoostRef.current + dy * 0.12));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Single time-based rAF loop across all 4 rows
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = () => {
      const metas = rowsMetaRef.current;
      for (let i = 0; i < 4; i++) {
        const el = rowRefs.current[i];
        const meta = metas[i];
        if (!el || !meta || meta.loopWidth <= 0) continue;
        // Wrap offset seamlessly within (-loopWidth, 0]
        let x = offsetsRef.current[i] % meta.loopWidth;
        if (x > 0) x -= meta.loopWidth;
        offsetsRef.current[i] = x;
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      }
      window.__PHOTO_WALL_OFFSETS__ = [...offsetsRef.current];
    };

    // Paint initial position immediately
    applyTransforms();

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (!isPausedRef.current) {
        const metas = rowsMetaRef.current;
        const speedMult =
          typeof window !== 'undefined' && typeof window.__PHOTO_WALL_SPEED__ === 'number'
            ? window.__PHOTO_WALL_SPEED__
            : 1;
        const boost = scrollBoostRef.current;
        scrollBoostRef.current *= Math.pow(0.08, dt); // smooth decay
        if (Math.abs(scrollBoostRef.current) < 0.05) scrollBoostRef.current = 0;

        for (let i = 0; i < 4; i++) {
          const meta = metas[i];
          if (!meta || meta.loopWidth <= 0) continue;
          const base = window.innerWidth < 768 ? meta.baseSpeedMobile : meta.baseSpeedDesktop;
          const dir = base < 0 ? -1 : 1;
          offsetsRef.current[i] += (base * speedMult + boost * dir * 0.35) * dt;
        }
        applyTransforms();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      data-testid="photo-backdrop"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white select-none"
    >
      {/* Single 30% opacity container over solid white; tiles stay at opacity 1 */}
      <div
        className="flex h-full w-full flex-col justify-between"
        style={{
          opacity: 0.3,
          paddingBlock: `${GUTTER}px`,
          gap: `${GUTTER}px`,
        }}
      >
        {rowsMeta.map((meta, rowIndex) => (
          <div
            key={`row-${rowIndex}`}
            className="relative w-full overflow-hidden"
            style={{ height: `${rowHeight}px` }}
          >
            <div
              ref={(el) => {
                rowRefs.current[rowIndex] = el;
              }}
              data-testid={`photo-wall-row-${rowIndex}`}
              className="flex items-center will-change-transform"
              style={{
                gap: `${GUTTER}px`,
                height: `${rowHeight}px`,
              }}
            >
              {/* Primary cycle + seamless wrap duplicate */}
              {[0, 1].map((cycle) =>
                meta.photos.map((photo, idx) => {
                  const width = meta.tileWidths[idx];
                  const dims = getPhotoDims(photo.id);
                  return (
                    <div
                      key={`${rowIndex}-${cycle}-${photo.id}`}
                      data-wall-photo-id={cycle === 0 ? photo.id : undefined}
                      className="shrink-0 overflow-hidden rounded-[6px] bg-white"
                      style={{
                        width: `${width}px`,
                        height: `${rowHeight}px`,
                      }}
                    >
                      <img
                        src={getPhotoThumbSrc(photo)}
                        alt=""
                        width={dims.w}
                        height={dims.h}
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  );
                }),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
