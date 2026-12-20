import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ShieldCheck, X } from 'lucide-react';
import type { CompactDictionary } from '../../data/compactTranslations';

interface PrivacyPolicyModalProps {
  open: boolean;
  t: CompactDictionary;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  open,
  t,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#091522]/60 p-4 backdrop-blur-[9px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      data-testid="privacy-policy-modal"
    >
      <div
        className="rn-modal-in relative flex max-h-[84dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-[20px] border border-[#BE9258]/36 bg-[#FCFAF6] text-[#091B35] shadow-[0_26px_64px_rgba(9,21,34,0.44)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#BE9258]/28 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#A94308]" strokeWidth={2} />
            <div>
              <h2
                id="privacy-modal-title"
                className="rn-display rn-deva-safe text-[20px] font-bold text-[#091B35] md:text-[23px]"
              >
                {t.privacy.title}
              </h2>
              <p className="rn-body text-[12px] text-[#172E50]">{t.privacy.updatedLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.privacy.close}
            data-testid="privacy-close-btn"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#091B35]/14 bg-[#FAF8F4] text-[#091B35] hover:border-[#EF791B]/55"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {t.privacy.sections.map((sec) => (
            <section key={sec.heading} className="space-y-1">
              <h3 className="rn-body text-[15px] font-bold text-[#091B35]">{sec.heading}</h3>
              <p className="rn-body text-[14px] leading-relaxed text-[#111827]">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
};
