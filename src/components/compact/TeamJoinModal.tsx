import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Loader2, MessageCircle, X } from 'lucide-react';
import type { CompactDictionary } from '../../data/compactTranslations';

export type TeamModalMode = 'join' | 'feedback';

export interface TeamFormState {
  fullName: string;
  mobile: string;
  contact: string;
  place: string;
  note: string;
  consent: boolean;
}

interface TeamJoinModalProps {
  mode: TeamModalMode | null;
  t: CompactDictionary;
  form: TeamFormState;
  onChangeForm: (next: TeamFormState) => void;
  onClose: () => void;
}

function normalizeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

/**
 * Dual-mode Join #Teamrajannaik / Feedback modal with separate fields, validation,
 * consent checkbox, loading indicator, and honest local-only handling:
 * - Join mode: Name (required), 10-digit Mobile (required), Locality (required), Optional Feedback, Consent (required).
 * - Feedback mode: Name (required), Locality (required), Contact (optional), Message (required >=10 chars), Consent (required).
 * - Never fakes server submission success — clearly prepares a WhatsApp message or local UTF-8 .txt draft.
 */
export const TeamJoinModal: React.FC<TeamJoinModalProps> = ({
  mode,
  t,
  form,
  onChangeForm,
  onClose,
}) => {
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isPreparing, setIsPreparing] = useState(false);

  useEffect(() => {
    if (!mode) return;
    setErrorMsg(null);
    setStatusMsg(null);
    setIsPreparing(false);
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
  }, [mode, onClose]);

  if (!mode || typeof document === 'undefined') return null;

  const isJoin = mode === 'join';

  const clearMessages = () => {
    if (errorMsg) setErrorMsg(null);
    if (statusMsg) setStatusMsg(null);
  };

  const validate = (): string | null => {
    if (form.fullName.trim().length < 2) return t.teamForm.invalidNameWarning;
    if (isJoin) {
      const digits = normalizeDigits(form.mobile);
      if (digits.length < 10 || digits.length > 12) return t.teamForm.invalidMobileWarning;
    }
    if (form.place.trim().length < 2) return t.teamForm.invalidLocalityWarning;
    if (!isJoin && form.note.trim().length < 10) return t.teamForm.invalidMessageWarning;
    if (!form.consent) return t.teamForm.consentWarning;
    return null;
  };

  const buildSummaryText = () => {
    const lines: string[] = [];
    if (isJoin) {
      lines.push(t.teamForm.joinMessagePrefix);
      lines.push(`${t.teamForm.fullNameLabel}: ${form.fullName.trim()}`);
      lines.push(`${t.teamForm.mobileLabel}: ${form.mobile.trim()}`);
      lines.push(`${t.teamForm.placeLabel}: ${form.place.trim()}`);
      if (form.note.trim()) {
        lines.push(`${t.teamForm.joinNoteLabel}: ${form.note.trim()}`);
      }
    } else {
      lines.push(t.teamForm.feedbackTitle);
      lines.push(`${t.teamForm.fullNameLabel}: ${form.fullName.trim()}`);
      lines.push(`${t.teamForm.placeLabel}: ${form.place.trim()}`);
      if (form.contact.trim()) {
        lines.push(`${t.teamForm.contactLabel}: ${form.contact.trim()}`);
      }
      lines.push(`${t.teamForm.feedbackNoteLabel}: ${form.note.trim()}`);
    }
    lines.push('');
    lines.push(isJoin ? t.teamForm.joinNotice : t.teamForm.feedbackNotice);
    return lines.join('\r\n');
  };

  const runAction = (kind: 'whatsapp' | 'draft') => {
    const validationError = validate();
    if (validationError) {
      setStatusMsg(null);
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg(null);
    setStatusMsg(null);
    setIsPreparing(true);

    window.setTimeout(() => {
      try {
        const text = buildSummaryText();
        if (kind === 'whatsapp') {
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setErrorMsg(t.pwa.offlineFormNote);
            return;
          }
          const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
          const link = document.createElement('a');
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setStatusMsg(t.teamForm.whatsappReadyToast);
        } else {
          const content = '\uFEFF' + text;
          const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = isJoin ? 'Teamrajannaik.txt' : 'rajan-naik-feedback.txt';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          setStatusMsg(t.teamForm.savedToast);
        }
      } catch {
        setErrorMsg(t.teamForm.errorGeneric);
      } finally {
        setIsPreparing(false);
      }
    }, 240);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[195] flex items-center justify-center bg-[#091522]/60 p-4 backdrop-blur-[9px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-join-modal-title"
      data-testid="team-join-modal"
    >
      <div
        className="rn-modal-in relative max-h-[90dvh] w-full max-w-[460px] overflow-y-auto rounded-[20px] border border-[#BE9258]/36 bg-[#FCFAF6] px-5 py-5 text-[#091B35] shadow-[0_26px_64px_rgba(9,21,34,0.44)] md:max-w-[500px] md:px-6 md:py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <h2
            id="team-join-modal-title"
            className="rn-display rn-deva-safe text-[22px] font-bold text-[#091B35] md:text-[26px]"
          >
            {isJoin ? t.teamForm.joinTitle : t.teamForm.feedbackTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.teamForm.close}
            data-testid="team-modal-close-btn"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#091B35]/14 bg-white text-[#091B35] transition-colors hover:border-[#EF791B]/55 hover:bg-[#FAF8F4]"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            runAction('whatsapp');
          }}
          className="flex flex-col gap-3.5"
        >
          <div>
            <label htmlFor="rn-team-name" className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]">
              {t.teamForm.fullNameLabel} <span className="text-[#A94308]">*</span>
            </label>
            <input
              ref={firstInputRef}
              id="rn-team-name"
              type="text"
              required
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => {
                onChangeForm({ ...form, fullName: e.target.value });
                clearMessages();
              }}
              placeholder={t.teamForm.fullNamePlaceholder}
              className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14.5px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          {isJoin && (
            <div>
              <label htmlFor="rn-team-mobile" className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]">
                {t.teamForm.mobileLabel} <span className="text-[#A94308]">*</span>
              </label>
              <input
                id="rn-team-mobile"
                type="tel"
                inputMode="numeric"
                required
                autoComplete="tel"
                value={form.mobile}
                onChange={(e) => {
                  onChangeForm({ ...form, mobile: e.target.value });
                  clearMessages();
                }}
                placeholder={t.teamForm.mobilePlaceholder}
                className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14.5px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
              />
            </div>
          )}

          <div>
            <label htmlFor="rn-team-place" className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]">
              {t.teamForm.placeLabel} <span className="text-[#A94308]">*</span>
            </label>
            <input
              id="rn-team-place"
              type="text"
              required
              value={form.place}
              onChange={(e) => {
                onChangeForm({ ...form, place: e.target.value });
                clearMessages();
              }}
              placeholder={t.teamForm.placePlaceholder}
              className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14.5px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          {!isJoin && (
            <div>
              <label htmlFor="rn-team-contact" className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]">
                {t.teamForm.contactLabel}
              </label>
              <input
                id="rn-team-contact"
                type="text"
                value={form.contact}
                onChange={(e) => {
                  onChangeForm({ ...form, contact: e.target.value });
                  clearMessages();
                }}
                placeholder={t.teamForm.contactPlaceholder}
                className="h-11 w-full rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 text-[14.5px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
              />
            </div>
          )}

          <div>
            <label htmlFor="rn-team-note" className="rn-body mb-1 block text-[13px] font-semibold text-[#091B35]">
              {isJoin ? t.teamForm.joinNoteLabel : t.teamForm.feedbackNoteLabel}{' '}
              {!isJoin && <span className="text-[#A94308]">*</span>}
            </label>
            <textarea
              id="rn-team-note"
              rows={3}
              required={!isJoin}
              value={form.note}
              onChange={(e) => {
                onChangeForm({ ...form, note: e.target.value });
                clearMessages();
              }}
              placeholder={isJoin ? t.teamForm.joinNotePlaceholder : t.teamForm.feedbackNotePlaceholder}
              className="w-full resize-none rounded-[10px] border border-[#091B35]/20 bg-white px-3.5 py-2.5 text-[14.5px] text-[#111827] outline-none transition-colors placeholder:text-[#172E50]/45 focus:border-[#EF791B]"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#BE9258]/35 bg-[#FFFFFF] p-3">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => {
                onChangeForm({ ...form, consent: e.target.checked });
                clearMessages();
              }}
              data-testid="team-consent-checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#A94308]"
            />
            <span className="rn-body text-[12.5px] leading-[1.45] text-[#172E50]">
              {t.teamForm.consentLabel}
            </span>
          </label>

          <p className="rn-body text-[12px] leading-[1.45] text-[#172E50]/85">
            {isJoin ? t.teamForm.joinNotice : t.teamForm.feedbackNotice}
          </p>

          {errorMsg && (
            <p className="rn-body rounded-lg bg-[#FFF3EB] px-3 py-2 text-[12.5px] font-semibold text-[#A94308]" role="alert" data-testid="team-form-error">
              {errorMsg}
            </p>
          )}
          {statusMsg && (
            <p className="rn-body rounded-lg bg-[#F3F5F8] px-3 py-2 text-[12.5px] font-semibold text-[#091B35]" role="status" data-testid="team-saved-feedback">
              {statusMsg}
            </p>
          )}

          <div className="mt-1 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="submit"
              disabled={isPreparing}
              data-testid="team-whatsapp-btn"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#A94308] px-4 py-2.5 text-[14px] font-semibold text-[#FFFFFF] shadow-[0_8px_18px_rgba(169,67,8,0.28)] transition-colors hover:bg-[#091B35] disabled:opacity-65"
            >
              {isPreparing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MessageCircle className="h-4 w-4" strokeWidth={2} />
              )}
              <span>{isPreparing ? t.teamForm.preparingLabel : t.teamForm.shareWhatsapp}</span>
            </button>

            <button
              type="button"
              disabled={isPreparing}
              onClick={() => runAction('draft')}
              data-testid="team-save-draft-btn"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#091B35]/25 bg-white px-4 py-2.5 text-[14px] font-semibold text-[#091B35] transition-colors hover:border-[#EF791B]/55 hover:bg-[#FAF8F4] disabled:opacity-65"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              <span>{t.teamForm.saveDraft}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
};
