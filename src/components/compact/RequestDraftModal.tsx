import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, X } from 'lucide-react';
import type { CompactLang } from '../../data/compactManifest';
import type { CompactDictionary } from '../../data/compactTranslations';

export interface RequestDraftState {
  location: string;
  when: string;
  issue: string;
  reference: string;
}

interface RequestDraftModalProps {
  open: boolean;
  lang: CompactLang;
  t: CompactDictionary;
  draft: RequestDraftState;
  onChangeDraft: (next: RequestDraftState) => void;
  onClose: () => void;
}

/**
 * Compact ivory Request Draft dialog (Navy, Saffron & Champagne Gold — ZERO green).
 * Generates and downloads a valid UTF-8 .txt file locally — never pretends to submit online.
 */
export const RequestDraftModal: React.FC<RequestDraftModalProps> = ({
  open,
  lang,
  t,
  draft,
  onChangeDraft,
  onClose,
}) => {
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'saved' | 'empty'>('none');

  useEffect(() => {
    if (!open) return;
    setFeedback('none');
    const id = requestAnimationFrame(() => firstInputRef.current?.focus({ preventScroll: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.location.trim() && !draft.issue.trim()) {
      setFeedback('empty');
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleString(
      lang === 'mr' ? 'mr-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN',
      { dateStyle: 'medium', timeStyle: 'short' },
    );

    const lines = [
      t.request.fileHeader,
      '========================================',
      `${t.request.fileSavedOn}: ${formattedDate}`,
      '',
      `${t.request.fileLocation}:`,
      draft.location.trim() || t.request.notProvided,
      '',
      `${t.request.fileWhen}:`,
      draft.when.trim() || t.request.notProvided,
      '',
      `${t.request.fileIssue}:`,
      draft.issue.trim() || t.request.notProvided,
      '',
      `${t.request.fileReference}:`,
      draft.reference.trim() || t.request.notProvided,
      '',
      '----------------------------------------',
      t.request.fileFooterNote,
    ];

    const content = '\uFEFF' + lines.join('\r\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = now.toISOString().slice(0, 10);
    link.download = `rajan-naik-feedback-draft-${stamp}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback('saved');
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[190] flex items-center justify-center bg-[#091522]/60 p-4 backdrop-blur-[9px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-draft-title"
      data-testid="request-draft-modal"
    >
      <div
        className="rn-modal-in relative w-full max-w-[440px] rounded-[20px] border border-[#BE9258]/36 bg-[#FCFAF6] px-5 py-5 text-[#091B35] shadow-[0_26px_64px_rgba(9,21,34,0.42)] md:max-w-[470px] md:px-6 md:py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <h2
            id="request-draft-title"
            className="rn-display rn-deva-safe text-[22px] font-bold text-[#091B35] md:text-[25px]"
          >
            {t.request.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.aria.closeDialog}
            data-testid="request-close-btn"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#091B35]/14 bg-white text-[#091B35] transition-colors hover:border-[#EF791B]/55 hover:bg-[#FAF8F4]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleDownload} className="flex flex-col gap-3">
          <div>
            <label
              htmlFor="rn-draft-location"
              className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]"
            >
              {t.request.locationLabel}
            </label>
            <input
              ref={firstInputRef}
              id="rn-draft-location"
              type="text"
              value={draft.location}
              onChange={(e) => {
                onChangeDraft({ ...draft, location: e.target.value });
                if (feedback !== 'none') setFeedback('none');
              }}
              placeholder={t.request.locationPlaceholder}
              className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          <div>
            <label
              htmlFor="rn-draft-when"
              className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]"
            >
              {t.request.whenLabel}
            </label>
            <input
              id="rn-draft-when"
              type="text"
              value={draft.when}
              onChange={(e) => onChangeDraft({ ...draft, when: e.target.value })}
              placeholder={t.request.whenPlaceholder}
              className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          <div>
            <label
              htmlFor="rn-draft-issue"
              className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]"
            >
              {t.request.issueLabel}
            </label>
            <textarea
              id="rn-draft-issue"
              rows={3}
              value={draft.issue}
              onChange={(e) => {
                onChangeDraft({ ...draft, issue: e.target.value });
                if (feedback !== 'none') setFeedback('none');
              }}
              placeholder={t.request.issuePlaceholder}
              className="w-full resize-none rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          <div>
            <label
              htmlFor="rn-draft-ref"
              className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]"
            >
              {t.request.referenceLabel}{' '}
              <span className="text-[12px] font-normal text-[#172E50]/75">
                {t.request.optionalTag}
              </span>
            </label>
            <input
              id="rn-draft-ref"
              type="text"
              value={draft.reference}
              onChange={(e) => onChangeDraft({ ...draft, reference: e.target.value })}
              placeholder={t.request.referencePlaceholder}
              className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          <p className="rn-body pt-0.5 text-[12px] leading-[1.45] text-[#172E50]">
            {t.request.localNotice}
          </p>

          {feedback === 'empty' && (
            <p className="rn-body text-[12.5px] font-semibold text-[#A94308]" role="alert">
              {t.request.emptyWarning}
            </p>
          )}
          {feedback === 'saved' && (
            <p
              className="rn-body text-[12.5px] font-semibold text-[#091B35]"
              role="status"
              data-testid="request-saved-feedback"
            >
              {t.request.savedFeedback}
            </p>
          )}

          <button
            type="submit"
            data-testid="request-save-btn"
            className="mt-1 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#091B35] px-5 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_10px_22px_rgba(9,27,53,0.28)] transition-colors hover:bg-[#A94308]"
          >
            <span>{t.request.saveButton}</span>
            <ArrowDown className="h-4 w-4" strokeWidth={2} />
          </button>
        </form>
      </div>
    </div>,
    document.body,
  );
};
