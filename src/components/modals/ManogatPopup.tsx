import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

const PDF_URL = '/documents/Rajan_Naik_Manogat.pdf';
const PDF_INTRINSIC_ASPECT = 694.5 / 1102.5; // ~0.6299

export interface ManogatLabels {
  dialogLabel: string;
  label: string;
  closeLabel: string;
  canvasAlt: string;
  fallbackText: string;
  openOriginal: string;
  zoomIn: string;
  zoomOut: string;
  resetZoom: string;
}

interface ManogatPopupProps {
  open: boolean;
  onClose: () => void;
  labels?: ManogatLabels;
}

export const ManogatPopup: React.FC<ManogatPopupProps> = ({ open, onClose, labels }) => {
  const { t } = useTranslation();
  const txt: ManogatLabels = labels ?? {
    dialogLabel: t('manogat.dialogLabel'),
    label: t('manogat.label'),
    closeLabel: t('manogat.closeLabel'),
    canvasAlt: t('manogat.canvasAlt'),
    fallbackText: t('manogat.fallbackText'),
    openOriginal: t('manogat.openOriginal'),
    zoomIn: t('gallery.zoomIn'),
    zoomOut: t('gallery.zoomOut'),
    resetZoom: t('manogat.resetZoom'),
  };
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [error, setError] = useState(false);
  const [aspect, setAspect] = useState(PDF_INTRINSIC_ASPECT);
  const [zoom, setZoom] = useState(1);
  const [docSize, setDocSize] = useState({ width: 520, height: 825 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollWrapRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const historyPushedRef = useRef(false);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef(1);
  const lastTapRef = useRef(0);
  const closingTimerRef = useRef<number | null>(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const computeDimensions = useCallback((pageAspect: number) => {
    const vw = window.innerWidth;
    const vh = window.visualViewport?.height ?? window.innerHeight;
    const isMobile = vw < 768;

    const maxW = isMobile ? vw * 0.94 : Math.min(620, vw - 48);
    const maxH = isMobile ? vh * 0.85 : vh * 0.88;

    let w = maxW;
    let h = w / pageAspect;
    if (h > maxH) {
      h = maxH;
      w = h * pageAspect;
    }
    setDocSize({ width: Math.round(w), height: Math.round(h) });
  }, []);

  // Coordinate mount/unmount with smooth opening/closing animation
  useEffect(() => {
    if (open) {
      if (closingTimerRef.current) {
        window.clearTimeout(closingTimerRef.current);
        closingTimerRef.current = null;
      }
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      setZoom(1);
      setError(false);
      computeDimensions(aspect);
    } else if (mounted) {
      setVisible(false);
      closingTimerRef.current = window.setTimeout(
        () => {
          setMounted(false);
          setRendered(false);
          previousFocusRef.current?.focus?.();
        },
        reducedMotion ? 30 : 400,
      );
    }
    return () => {
      if (closingTimerRef.current) {
        window.clearTimeout(closingTimerRef.current);
      }
    };
  }, [open, mounted, aspect, computeDimensions, reducedMotion]);

  // Trigger opening reveal once the first PDF page is rendered (or on error)
  useEffect(() => {
    if (!open || !mounted) return;
    if (!rendered && !error) return;
    const frame = requestAnimationFrame(() => {
      setVisible(true);
      window.setTimeout(() => closeBtnRef.current?.focus({ preventScroll: true }), 80);
    });
    return () => cancelAnimationFrame(frame);
  }, [open, mounted, rendered, error]);

  // Lock background scroll & pause Three.js rendering while open
  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('manogat-pause', { detail: true }));

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouchAction;
      window.dispatchEvent(new CustomEvent('manogat-pause', { detail: false }));
    };
  }, [mounted]);

  // Recompute fitted box on resize / orientation change without reopening
  useEffect(() => {
    if (!mounted) return;
    const onResize = () => computeDimensions(aspect);
    window.addEventListener('resize', onResize, { passive: true });
    window.visualViewport?.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.visualViewport?.removeEventListener('resize', onResize);
    };
  }, [mounted, aspect, computeDimensions]);

  // Keyboard Escape + minimal focus trap
  useEffect(() => {
    if (!mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mounted, onClose]);

  // Support mobile browser back button to close popup
  useEffect(() => {
    if (!open) return;
    if (!historyPushedRef.current) {
      window.history.pushState({ manogatOpen: true }, '');
      historyPushedRef.current = true;
    }
    const onPopState = () => {
      historyPushedRef.current = false;
      onClose();
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      if (historyPushedRef.current && window.history.state?.manogatOpen) {
        historyPushedRef.current = false;
        window.history.back();
      }
    };
  }, [open, onClose]);

  // Load and render Page 1 of the original Marathi PDF to high-DPI canvas
  useEffect(() => {
    if (!mounted || !open) return;
    let cancelled = false;
    let pdfDoc: PDFDocumentProxy | null = null;
    let renderTask: RenderTask | null = null;

    const loadingTask = pdfjsLib.getDocument({
      url: PDF_URL,
    });

    const loadAndRender = async () => {
      try {
        pdfDoc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }
        const page = await pdfDoc.getPage(1);
        const baseViewport = page.getViewport({ scale: 1 });
        const pageAspect = baseViewport.width / baseViewport.height;
        setAspect(pageAspect);
        computeDimensions(pageAspect);

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        // Sharp Marathi typography capped responsibly for mid-range mobile memory
        const dpr = Math.min(window.devicePixelRatio || 1, 2.2);
        const targetCssWidth = Math.min(Math.max(window.innerWidth * 0.94, 480), 920);
        const maxPixelWidth = window.innerWidth < 768 ? 1600 : 2100;
        const rawScale = (targetCssWidth * dpr) / baseViewport.width;
        const safeScale = Math.min(rawScale, maxPixelWidth / baseViewport.width);

        const viewport = page.getViewport({ scale: Math.max(1.2, safeScale) });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) {
          setError(true);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        await renderTask.promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch (err) {
        if (!cancelled) {
          // Ignore cancellations triggered by unmount
          if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
            setError(true);
          }
        }
      }
    };

    loadAndRender();

    return () => {
      cancelled = true;
      renderTask?.cancel();
      loadingTask.destroy().catch(() => {});
      void pdfDoc;
    };
  }, [mounted, open, computeDimensions]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDistRef.current = Math.hypot(dx, dy);
      pinchStartZoomRef.current = zoom;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        setZoom((z) => (z > 1.05 ? 1 : 1.75));
      }
      lastTapRef.current = now;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const next = Math.min(2.6, Math.max(1, pinchStartZoomRef.current * (dist / pinchStartDistRef.current)));
      setZoom(Number(next.toFixed(2)));
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
  };

  if (!mounted || typeof document === 'undefined') return null;

  const transitionEase = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const zoomedWidth = Math.round(docSize.width * zoom);
  const zoomedHeight = Math.round(docSize.height * zoom);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={txt.dialogLabel}
      data-testid="manogat-popup"
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6"
      style={{
        paddingTop: 'max(12px, env(safe-area-inset-top))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
        paddingLeft: 'max(12px, env(safe-area-inset-left))',
        paddingRight: 'max(12px, env(safe-area-inset-right))',
        background: visible ? 'rgba(10, 15, 20, 0.42)' : 'rgba(10, 15, 20, 0)',
        backdropFilter: visible ? 'blur(14px)' : 'blur(0px)',
        WebkitBackdropFilter: visible ? 'blur(14px)' : 'blur(0px)',
        transition: reducedMotion
          ? 'opacity 100ms ease'
          : `background 400ms ${transitionEase}, backdrop-filter 400ms ${transitionEase}, -webkit-backdrop-filter 400ms ${transitionEase}`,
        pointerEvents: open ? 'auto' : 'none',
      }}
      onClick={onClose}
    >
      {/* Scroll/Zoom wrapper around the printed letter */}
      <div
        ref={scrollWrapRef}
        className="relative flex max-h-full max-w-full items-center justify-center overflow-auto overscroll-contain no-scrollbar"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Document Surface */}
        <div
          className="relative shrink-0 overflow-hidden bg-white"
          onClick={(e) => e.stopPropagation()}
          style={{
            width: `${zoomedWidth}px`,
            height: `${zoomedHeight}px`,
            borderRadius: '10px',
            boxShadow:
              '0 30px 100px rgba(0, 0, 0, 0.34), 0 8px 30px rgba(0, 0, 0, 0.16)',
            opacity: visible ? 1 : 0,
            transform: visible
              ? 'translateY(0) scale(1)'
              : open
                ? 'translateY(28px) scale(0.95)'
                : 'translateY(12px) scale(0.97)',
            filter: visible ? 'blur(0px)' : open ? 'blur(5px)' : 'blur(0px)',
            transition: reducedMotion
              ? 'opacity 120ms ease'
              : `opacity ${open ? 560 : 380}ms ${transitionEase}, transform ${open ? 580 : 380}ms ${transitionEase}, filter ${open ? 520 : 320}ms ${transitionEase}`,
          }}
        >
          {error ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center text-[#0B1C36]">
              <p className="rn-display text-2xl font-semibold">{txt.label}</p>
              <p className="max-w-xs text-sm text-[#1C3556]">{txt.fallbackText}</p>
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#10243B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B84408]"
              >
                <span>{txt.openOriginal}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              aria-label={txt.canvasAlt}
              className="block h-full w-full select-none"
            />
          )}

          {/* White circular backing mask covering the PDF's printed X when unzoomed */}
          {!error && zoom === 1 && (
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={txt.closeLabel}
              data-testid="manogat-close-btn"
              className="group absolute z-20 flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#142235]/12 bg-[#FAF7F0] text-[#1D242C] shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-all duration-[220ms] hover:scale-[1.06] hover:border-[#E87924] hover:bg-[#E87924] hover:text-white focus-visible:outline-[#E87924]"
              style={{
                top: '5.2%',
                right: '6.1%',
                transform: 'translate(50%, -50%)',
              }}
            >
              <X className="h-[19px] w-[19px]" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Persistent accessible close button when zoomed or on error fallback */}
      {(zoom > 1 || error) && (
        <button
          ref={error || zoom > 1 ? closeBtnRef : undefined}
          type="button"
          onClick={onClose}
          aria-label={txt.closeLabel}
          data-testid="manogat-close-btn-fixed"
          className="fixed right-4 top-4 z-[210] flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#142235]/15 bg-[#FAF7F0] text-[#1D242C] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-[220ms] hover:scale-[1.06] hover:border-[#E87924] hover:bg-[#E87924] hover:text-white sm:right-6 sm:top-6"
          style={{
            marginTop: 'env(safe-area-inset-top)',
            marginRight: 'env(safe-area-inset-right)',
          }}
        >
          <X className="h-[19px] w-[19px]" strokeWidth={2} />
        </button>
      )}

      {/* Discreet bottom zoom controls (daylight white glass matching redesigned shell) */}
      {!error && rendered && (
        <div
          className="fixed bottom-2.5 left-1/2 z-[210] flex -translate-x-1/2 items-center rounded-full border border-[#B88746]/30 bg-white/95 text-[#0B1C36] shadow-[0_8px_24px_rgba(11,28,54,0.18)] backdrop-blur-md transition-opacity duration-300"
          style={{
            opacity: visible ? 1 : 0,
            marginBottom: 'env(safe-area-inset-bottom)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
            disabled={zoom <= 1}
            aria-label={txt.zoomOut}
            className="flex h-9 w-9 items-center justify-center rounded-l-full text-[#10243B] transition-colors hover:text-[#AC440B] disabled:opacity-35"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[48px] text-center text-xs font-semibold tabular-nums text-[#1C3556]">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
            disabled={zoom >= 2.5}
            aria-label={txt.zoomIn}
            className="flex h-9 w-9 items-center justify-center rounded-r-full text-[#10243B] transition-colors hover:text-[#AC440B] disabled:opacity-35"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label={txt.resetZoom}
              className="flex h-9 w-9 items-center justify-center rounded-r-full border-l border-[#B88746]/25 text-[#A83E08] transition-colors hover:bg-[#FDFBF6]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </div>,
    document.body,
  );
};
