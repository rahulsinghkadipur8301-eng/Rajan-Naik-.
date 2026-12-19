import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { PhotoRecord } from '../../data/photos';
import { wrapIndex } from '../../utils/gallery';
import { useMotion } from '../../contexts/MotionContext';

interface LightboxModalProps {
  photos: PhotoRecord[];
  activeId: string | null;
  onChangeId: (id: string) => void;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  activeId,
  onChangeId,
  onClose,
}) => {
  const { t, i18n } = useTranslation();
  const { setOverlayPaused } = useMotion();
  const lang = (i18n.language?.slice(0, 2) || 'en') as 'en' | 'mr' | 'hi';
  const [zoom, setZoom] = useState(1);
  const [copied, setCopied] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const index = activeId ? photos.findIndex((p) => p.id === activeId) : -1;
  const active = index >= 0 ? photos[index] : null;

  useEffect(() => {
    setZoom(1);
    setCopied(false);
  }, [activeId]);

  useEffect(() => {
    setOverlayPaused('lightbox', Boolean(active));
    return () => setOverlayPaused('lightbox', false);
  }, [active, setOverlayPaused]);

  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeId(photos[wrapIndex(index, 1, photos.length)].id);
      if (e.key === 'ArrowLeft') onChangeId(photos[wrapIndex(index, -1, photos.length)].id);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, index, photos, onClose, onChangeId]);

  const handleShare = async () => {
    if (!active) return;
    const url = `${window.location.origin}/gallery?photo=${active.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.title[lang]}
      data-testid="lightbox-modal"
      className="fixed inset-0 z-[120] flex flex-col bg-white/97 text-[#192723] backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between border-b border-[#E9E5DC] bg-white px-4 py-2.5 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 text-[13px] font-semibold tabular-nums text-[#485951]">
          <span className="text-[#192723]">
            {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-[#AF8647]">
            ·
          </span>
          <span>ID {active.id}</span>
        </div>
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            aria-label={t('gallery.zoomOut')}
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#485951] transition-colors hover:bg-[#FCFBF8] hover:text-[#192723]"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={t('gallery.zoomIn')}
            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(1))))}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#485951] transition-colors hover:bg-[#FCFBF8] hover:text-[#192723]"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={t('gallery.share')}
            onClick={handleShare}
            className="flex h-10 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium text-[#485951] transition-colors hover:bg-[#FCFBF8] hover:text-[#126343]"
          >
            {copied ? <Check className="h-4 w-4 text-[#126343]" /> : <Share2 className="h-4 w-4" />}
            <span className="hidden sm:inline">
              {copied ? t('gallery.copied') : t('gallery.share')}
            </span>
          </button>
          <a
            href={active.src}
            download={active.filename}
            aria-label={t('gallery.download')}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#485951] transition-colors hover:bg-[#FCFBF8] hover:text-[#126343]"
          >
            <Download className="h-4 w-4" />
          </a>
          <button
            type="button"
            aria-label={t('gallery.close')}
            onClick={onClose}
            data-testid="lightbox-close-btn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E5DC] bg-white text-[#192723] transition-colors hover:border-[#A83B07] hover:bg-[#A83B07] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Image Stage (uses full original high-resolution photograph) */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto bg-[#FCFBF8] p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(diff) > 48) {
            const delta = diff < 0 ? 1 : -1;
            onChangeId(photos[wrapIndex(index, delta, photos.length)].id);
          }
          touchStartX.current = null;
        }}
      >
        <button
          type="button"
          aria-label={t('gallery.prev')}
          onClick={() => onChangeId(photos[wrapIndex(index, -1, photos.length)].id)}
          className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9E5DC] bg-white/95 text-[#192723] shadow-sm transition-colors hover:border-[#126343] hover:text-[#126343]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          key={active.id}
          src={active.src}
          alt={active.alt[lang]}
          style={{ transform: `scale(${zoom})`, transition: 'transform 200ms ease' }}
          className="max-h-[70svh] max-w-full rounded-[8px] object-contain shadow-[0_12px_40px_rgba(25,39,35,0.12)] select-none"
        />

        <button
          type="button"
          aria-label={t('gallery.next')}
          onClick={() => onChangeId(photos[wrapIndex(index, 1, photos.length)].id)}
          className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E9E5DC] bg-white/95 text-[#192723] shadow-sm transition-colors hover:border-[#126343] hover:text-[#126343]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption Bar */}
      <div
        className="border-t border-[#E9E5DC] bg-white px-5 py-3.5"
        style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="text-[18px] font-semibold text-[#192723]">{active.title[lang]}</h3>
          <p className="mt-0.5 text-[14px] text-[#485951]">{active.caption[lang]}</p>
          {active.reviewStatus === 'review-required' && active.reviewNote && (
            <p className="mt-1.5 text-[12px] font-medium text-[#A83B07]">
              {t('gallery.reviewBadge')} — {active.reviewNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
