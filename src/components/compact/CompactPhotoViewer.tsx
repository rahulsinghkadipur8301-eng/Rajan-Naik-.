import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { CompactLang, CompactPhotoItem } from '../../data/compactManifest';
import type { CompactDictionary } from '../../data/compactTranslations';

interface CompactPhotoViewerProps {
  photos: CompactPhotoItem[];
  activeIndex: number | null;
  lang: CompactLang;
  t: CompactDictionary;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

/**
 * Compact centered floating Midnight Navy photo viewer (ZERO green).
 * Preserves blurred background context around the card and displays 01 / 55.
 */
export const CompactPhotoViewer: React.FC<CompactPhotoViewerProps> = ({
  photos,
  activeIndex,
  lang,
  t,
  onChangeIndex,
  onClose,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const current = isOpen ? photos[activeIndex] : null;
  const total = photos.length;

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % total);
  };

  useEffect(() => {
    if (!isOpen) return;
    const id = requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const nextPhoto = photos[(activeIndex + 1) % total];
    const prevPhoto = photos[(activeIndex - 1 + total) % total];
    [nextPhoto, prevPhoto].forEach((p) => {
      if (!p) return;
      const img = new Image();
      img.src = p.src;
    });
  }, [isOpen, activeIndex, photos, total]);

  if (!isOpen || !current || typeof document === 'undefined') return null;

  const sectionTitle = t.sections[current.sectionId].title;
  const displayNum = String(activeIndex + 1).padStart(2, '0');
  const displayTotal = String(total).padStart(2, '0');

  return createPortal(
    <div
      className="fixed inset-0 z-[180] flex items-center justify-center bg-[#091522]/74 p-3 backdrop-blur-[10px] md:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${sectionTitle} — ${displayNum} / ${displayTotal}`}
      data-testid="compact-photo-viewer"
    >
      <div
        className="rn-viewer-card rn-modal-in flex flex-col justify-between px-3.5 py-3 text-white md:px-4 md:py-3.5"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const startX = touchStartXRef.current;
          touchStartXRef.current = null;
          if (startX === null) return;
          const endX = e.changedTouches[0]?.clientX ?? startX;
          const delta = endX - startX;
          if (Math.abs(delta) > 48) {
            if (delta < 0) goNext();
            else goPrev();
          }
        }}
      >
        {/* Top bar: section heading + circular X */}
        <div className="mb-2 flex items-center justify-between gap-4 px-0.5">
          <p className="rn-body truncate text-[13px] font-medium text-[#FFD493] md:text-[14px]">
            {sectionTitle}
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.aria.closeDialog}
            data-testid="viewer-close-btn"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#EF791B] hover:bg-[#A94308]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Center uncropped original image */}
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
          <img
            key={current.id}
            src={current.src}
            alt={current.alt[lang] || current.alt.en}
            width={current.w}
            height={current.h}
            className="rn-viewer-img select-none bg-[#091522]"
            draggable={false}
          />
        </div>

        {/* Bottom bar: ←  01 / 55  → */}
        <div className="mt-2.5 flex items-center justify-center gap-4 md:mt-3 md:gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.aria.prevPhoto}
            data-testid="viewer-prev-btn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/28 bg-white/10 text-white transition-colors hover:border-[#EF791B] hover:bg-[#A94308]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          </button>

          <span
            className="min-w-[68px] text-center text-[13px] font-semibold tabular-nums text-[#FFFFFF] md:text-[14px]"
            data-testid="viewer-counter"
          >
            {displayNum} {t.viewer.counterSeparator} {displayTotal}
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label={t.aria.nextPhoto}
            data-testid="viewer-next-btn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/28 bg-white/10 text-white transition-colors hover:border-[#EF791B] hover:bg-[#A94308]"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};
