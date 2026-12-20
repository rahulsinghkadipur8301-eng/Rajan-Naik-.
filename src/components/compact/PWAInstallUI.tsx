import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Compass, Download, PlusSquare, Share, WifiOff, X } from 'lucide-react';
import type { CompactDictionary } from '../../data/compactTranslations';

interface PWAInstallBannerProps {
  visible: boolean;
  t: CompactDictionary;
  onInstall: () => void;
  onDismiss: () => void;
}

/**
 * Discreet premium floating install banner shown to eligible mobile visitors after ~8s.
 * Sits cleanly above the mobile bottom navigation without obstructing controls.
 */
export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({
  visible,
  t,
  onInstall,
  onDismiss,
}) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.pwa.bannerTitle}
      data-testid="pwa-install-banner"
      className="rn-modal-in fixed left-3 right-3 z-[85] mx-auto max-w-[420px] rounded-2xl border border-[#BE9258]/42 bg-[#FCFAF6] p-3 text-[#091B35] shadow-[0_14px_38px_rgba(9,21,34,0.22)] md:left-auto md:right-6 md:bottom-6 md:w-[360px]"
      style={{
        bottom: 'calc(var(--bottom-nav-h) + 12px)',
      }}
    >
      <div className="flex items-center gap-3">
        <img
          src="/pwa-192x192.png"
          alt="Rajan Naik"
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded-xl object-cover shadow-sm ring-1 ring-[#BE9258]/35"
        />
        <div className="min-w-0 flex-1">
          <p className="rn-display truncate text-[15px] font-bold leading-tight text-[#091B35]">
            {t.pwa.bannerTitle}
          </p>
          <p className="rn-body mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#172E50]">
            {t.pwa.bannerSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t.pwa.dismiss}
          data-testid="pwa-dismiss-btn"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#172E50]/70 transition-colors hover:bg-[#091B35]/6 hover:text-[#091B35]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-2.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[12.5px] font-medium text-[#172E50] hover:bg-[#091B35]/5"
        >
          {t.pwa.dismiss}
        </button>
        <button
          type="button"
          onClick={onInstall}
          data-testid="pwa-install-btn"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#A94308] px-4 py-1.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(169,67,8,0.32)] transition-colors hover:bg-[#EF791B]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{t.pwa.installButton}</span>
        </button>
      </div>
    </div>
  );
};

interface IOSInstallSheetProps {
  open: boolean;
  t: CompactDictionary;
  onClose: () => void;
}

/**
 * Elegant iPhone Safari Add-to-Home-Screen instruction sheet with visual step icons.
 * Never simulates fake native installation.
 */
export const IOSInstallSheet: React.FC<IOSInstallSheetProps> = ({ open, t, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const steps = [
    { icon: Compass, text: t.pwa.iosStep1 },
    { icon: Share, text: t.pwa.iosStep2 },
    { icon: PlusSquare, text: t.pwa.iosStep3 },
    { icon: CheckCircle2, text: t.pwa.iosStep4 },
  ];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-install-title"
      data-testid="ios-install-sheet"
      className="fixed inset-0 z-[210] flex items-end justify-center bg-[#091522]/60 p-3 backdrop-blur-[6px] sm:items-center sm:p-5"
      onClick={onClose}
    >
      <div
        className="rn-modal-in w-full max-w-[400px] rounded-[22px] border border-[#BE9258]/40 bg-[#FCFAF6] p-5 text-[#091B35] shadow-[0_24px_60px_rgba(9,21,34,0.42)]"
        onClick={(e) => e.stopPropagation()}
        style={{ paddingBottom: 'max(20px, env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#BE9258]/28 pb-3.5">
          <div className="flex items-center gap-3">
            <img
              src="/apple-touch-icon.png"
              alt="Rajan Naik"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl shadow-sm ring-1 ring-[#BE9258]/35"
            />
            <div>
              <h2 id="ios-install-title" className="rn-display text-[19px] font-bold leading-tight text-[#091B35]">
                {t.pwa.iosTitle}
              </h2>
              <p className="rn-body text-[12px] text-[#172E50]">{t.pwa.bannerSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.pwa.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#091B35]/14 bg-white text-[#091B35] hover:bg-[#FAF8F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-4 space-y-3">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <li key={idx} className="flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-[#091B35]/8">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF3EB] text-[13px] font-bold text-[#A94308]">
                  {idx + 1}
                </span>
                <Icon className="h-4.5 w-4.5 shrink-0 text-[#172E50]" />
                <span className="rn-body text-[14px] font-medium leading-snug text-[#091B35]">
                  {step.text}
                </span>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#091B35] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#A94308]"
        >
          {t.pwa.close}
        </button>
      </div>
    </div>,
    document.body,
  );
};

interface OfflineIndicatorProps {
  online: boolean;
  t: CompactDictionary;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ online, t }) => {
  if (online) return null;

  return (
    <div
      role="status"
      data-testid="offline-indicator"
      className="fixed left-1/2 z-[180] flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#BE9258]/50 bg-[#091522] px-4 py-2 text-[12.5px] font-medium text-[#FFF3DC] shadow-[0_10px_28px_rgba(0,0,0,0.34)]"
      style={{ top: 'calc(var(--header-h) + 10px)' }}
    >
      <WifiOff className="h-3.5 w-3.5 text-[#EF791B]" />
      <span className="whitespace-nowrap">{t.pwa.offlineNotice}</span>
    </div>
  );
};
