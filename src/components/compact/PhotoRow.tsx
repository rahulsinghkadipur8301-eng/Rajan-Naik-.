import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  computeJustifiedRow,
  type CompactLang,
  type CompactPhotoItem,
} from '../../data/compactManifest';

interface PhotoRowProps {
  photos: CompactPhotoItem[];
  lang: CompactLang;
  rowSide: 'right' | 'left'; // Controls alternating 3D entrance direction
  openLabel: string;
  maxRowHeight: number;
  gapPx?: number;
  onSelectPhoto: (photo: CompactPhotoItem, triggerEl: HTMLElement) => void;
}

const isTouchPointer = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
};

export const PhotoRow: React.FC<PhotoRowProps> = ({
  photos,
  lang,
  rowSide,
  openLabel,
  maxRowHeight,
  gapPx = 10,
  onSelectPhoto,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const rectW = Math.floor(el.getBoundingClientRect().width);
      const safeViewportW = typeof window !== 'undefined' ? window.innerWidth - 28 : rectW;
      const next = Math.max(0, Math.min(rectW, safeViewportW > 0 ? safeViewportW : rectW));
      if (next > 0) setContainerWidth(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const layout = useMemo(() => {
    const ratios = photos.map((p) => p.ratio);
    const fallbackW =
      typeof window !== 'undefined' ? Math.max(240, window.innerWidth - 32) : 340;
    const effectiveWidth = containerWidth > 0 ? containerWidth : fallbackW;
    return computeJustifiedRow(ratios, effectiveWidth, gapPx, maxRowHeight);
  }, [photos, containerWidth, gapPx, maxRowHeight]);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isTouchPointer() || e.pointerType !== 'mouse') return;
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    btn.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`);
    btn.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    btn.style.setProperty('--rx', '0deg');
    btn.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={containerRef}
      className="flex w-full items-center justify-center"
      style={{ gap: `${gapPx}px` }}
    >
      {photos.map((photo, idx) => {
        const w = Math.floor(layout.widths[idx] ?? 120);
        const h = Math.floor(layout.height ?? 100);
        const enterX = rowSide === 'right' ? 24 : -24;
        const enterRy = rowSide === 'right' ? 9 : -9;
        const delayMs = 90 + idx * 70;
        const altText = photo.alt[lang] || photo.alt.en;

        return (
          <button
            key={photo.id}
            type="button"
            className="rn-photo-card shrink-0"
            data-testid={`editorial-photo-${photo.id}`}
            data-photo-id={photo.id}
            aria-label={`${openLabel}: ${altText} (${photo.id} / 56)`}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={(e) => onSelectPhoto(photo, e.currentTarget)}
            style={
              {
                width: `${w}px`,
                height: `${h}px`,
                '--enter-x': `${enterX}px`,
                '--enter-ry': `${enterRy}deg`,
                '--enter-delay': `${delayMs}ms`,
              } as React.CSSProperties
            }
          >
            <img
              src={photo.mediumSrc}
              alt={altText}
              width={photo.w}
              height={photo.h}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="block h-full w-full select-none object-cover object-top"
              style={{
                objectPosition: photo.ratio < 0.9 ? 'center 18%' : 'center 26%',
              }}
            />
          </button>
        );
      })}
    </div>
  );
};
